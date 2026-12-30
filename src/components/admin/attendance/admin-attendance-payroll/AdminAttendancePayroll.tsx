import React, { useEffect, useMemo, useState } from 'react';
import { Text, TextInput } from '../../../../context/AppZoom';
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  Share,
  Switch,
  TouchableOpacity,
  View,
} from 'react-native';

import { useBusiness } from '../../../../context/BusinessContext';
import { DateCalendarField, DateTimeCalendarField } from '../../../common/date-calendar-field/DateCalendarField';
import {
  AttendancePayrollPreviewItem,
  AttendancePayrollRun,
  AttendancePayrollRunDetail,
  AttendancePayrollRunItem,
  AttendancePayrollSetting,
  PayrollPayBasis,
  PayrollPaymentMethod,
  closeAttendancePayrollRun,
  getAttendancePayrollPreview,
  getAttendancePayrollRunDetail,
  getAttendancePayrollRuns,
  getAttendancePayrollSettings,
  markAttendancePayrollItemPaid,
  saveAttendancePayrollSetting,
  sendPayrollReceiptEmail,
  voidAttendancePayrollRun,
} from '../../../../services/attendanceService';

import { styles } from './AdminAttendancePayroll.styles';
import {
  EmployeeBankAccount,
  getEmployeeBankAccounts,
} from '../../../../services/paymentAccountService';
import { AdminEmployeeBankAccounts } from '../../payroll/employee-bank-accounts/AdminEmployeeBankAccounts';
function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function dateInput(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function defaultStartDate(): string {
  const date = new Date();
  date.setDate(date.getDate() - 6);
  return dateInput(date);
}

function money(value: number, currency = 'MXN'): string {
  try {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

function basisLabel(value: PayrollPayBasis): string {
  if (value === 'hourly') return 'POR HORA';
  if (value === 'weekly') return 'SEMANAL';
  return 'POR DÍA';
}

function statusLabel(value: string): string {
  if (value === 'paid') return 'PAGADO';
  if (value === 'partially_paid') return 'PARCIALMENTE PAGADO';
  if (value === 'voided') return 'ANULADO';
  return 'CERRADO';
}

function paymentMethodLabel(value: PayrollPaymentMethod | null): string {
  if (value === 'cash') return 'Efectivo';
  if (value === 'transfer') return 'Transferencia';
  if (value === 'card') return 'Tarjeta';
  if (value === 'other') return 'Otro';
  return 'Sin registrar';
}

function parseNumber(value: string, fallback = 0): number {
  const parsed = Number(value.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (error && typeof error === 'object') {
    const value = error as {
      message?: unknown;
      details?: unknown;
      hint?: unknown;
      code?: unknown;
    };

    const parts = [
      typeof value.message === 'string' ? value.message : null,
      typeof value.details === 'string' && value.details ? value.details : null,
      typeof value.hint === 'string' && value.hint ? `Hint: ${value.hint}` : null,
      typeof value.code === 'string' && value.code ? `Código: ${value.code}` : null,
    ].filter(Boolean);

    if (parts.length > 0) {
      return parts.join('\n');
    }
  }

  try {
    return JSON.stringify(error);
  } catch {
    return 'Ocurrió un error desconocido.';
  }
}

function formatDateTime(value: string | null): string {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('es-MX');
}

export function AdminAttendancePayroll() {
  const { theme } = useBusiness();
  const [activeView, setActiveView] = useState<'summary' | 'new' | 'history' | 'banking'>('summary');
  const [bankAccounts, setBankAccounts] = useState<EmployeeBankAccount[]>([]);

  const [settings, setSettings] = useState<AttendancePayrollSetting[]>([]);
  const [settingsLoading, setSettingsLoading] = useState(true);
  const [savingUserId, setSavingUserId] = useState<string | null>(null);

  const [startDate, setStartDate] = useState(defaultStartDate());
  const [endDate, setEndDate] = useState(dateInput(new Date()));
  const [notes, setNotes] = useState('');
  const [preview, setPreview] = useState<AttendancePayrollPreviewItem[]>([]);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);

  const [runs, setRuns] = useState<AttendancePayrollRun[]>([]);
  const [selectedRun, setSelectedRun] = useState<AttendancePayrollRunDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [payingItemId, setPayingItemId] = useState<string | null>(null);
  const [paymentItemId, setPaymentItemId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PayrollPaymentMethod>('cash');
  const [paymentReference, setPaymentReference] = useState('');
  const [voidReason, setVoidReason] = useState('');
  const [voiding, setVoiding] = useState(false);
  const [emailingItemId, setEmailingItemId] = useState<string | null>(null);

  const loadSettings = async (): Promise<void> => {
    try {
      setSettingsLoading(true);
      setSettings(await getAttendancePayrollSettings());
    } catch (error) {
      Alert.alert('No se pudo cargar nómina', error instanceof Error ? error.message : 'Ocurrió un error.');
    } finally {
      setSettingsLoading(false);
    }
  };

  const loadRuns = async (): Promise<void> => {
    try {
      setRuns(await getAttendancePayrollRuns());
    } catch (error) {
      console.error('No se pudieron cargar los cortes de nómina:', error);
    }
  };

  const loadBankAccounts = async (): Promise<void> => {
    try {
      setBankAccounts(await getEmployeeBankAccounts());
    } catch (error) {
      console.warn('No se pudieron cargar los datos bancarios de empleados:', error);
    }
  };

  const loadRunDetail = async (runId: string): Promise<void> => {
    try {
      setDetailLoading(true);
      setSelectedRun(await getAttendancePayrollRunDetail(runId));
      setPaymentItemId(null);
      setPaymentReference('');
      setVoidReason('');
    } catch (error) {
      Alert.alert('No se pudo abrir el corte', error instanceof Error ? error.message : 'Ocurrió un error.');
    } finally {
      setDetailLoading(false);
    }
  };

  useEffect(() => {
    void loadSettings();
    void loadRuns();
    void loadBankAccounts();
  }, []);

  const updateSetting = <K extends keyof AttendancePayrollSetting>(
    userId: string,
    key: K,
    value: AttendancePayrollSetting[K],
  ): void => {
    setSettings(current => current.map(item => item.userId === userId ? { ...item, [key]: value } : item));
  };

  const saveSetting = async (setting: AttendancePayrollSetting): Promise<void> => {
    if (setting.baseRate < 0) {
      Alert.alert('Sueldo inválido', 'El sueldo no puede ser negativo.');
      return;
    }
    if (setting.overtimeMultiplier < 1) {
      Alert.alert('Multiplicador inválido', 'Las horas extra deben usar un multiplicador de al menos 1.');
      return;
    }

    try {
      setSavingUserId(setting.userId);
      await saveAttendancePayrollSetting(setting);
      await loadSettings();
      setPreview([]);
      Alert.alert('Configuración guardada', `Nómina actualizada para ${setting.employeeName}.`);
    } catch (error) {
      Alert.alert('No se pudo guardar', error instanceof Error ? error.message : 'Ocurrió un error.');
    } finally {
      setSavingUserId(null);
    }
  };

  const generatePreview = async (): Promise<void> => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
      Alert.alert('Fechas inválidas', 'Selecciona un rango de fechas válido.');
      return;
    }
    if (endDate < startDate) {
      Alert.alert('Fechas inválidas', 'La fecha final debe ser igual o posterior a la inicial.');
      return;
    }

    try {
      setPreviewLoading(true);
      setPreviewError(null);
      const result = await getAttendancePayrollPreview({ startDate, endDate });
      setPreview(result);
      if (result.length === 0) {
        setPreviewError('No se encontraron empleados o jornadas para calcular en el periodo seleccionado.');
      }
    } catch (error) {
      const message = getErrorMessage(error);
      console.error('No se pudo calcular la nómina:', error);
      setPreview([]);
      setPreviewError(message);
      Alert.alert('No se pudo calcular la nómina', message);
    } finally {
      setPreviewLoading(false);
    }
  };

  const totals = useMemo(() => preview.reduce(
    (acc, item) => ({
      scheduled: acc.scheduled + item.scheduledPay,
      deductions: acc.deductions + item.absenceDeduction + item.lateDeduction + item.earlyLeaveDeduction,
      overtime: acc.overtime + item.overtimePay,
      total: acc.total + item.totalPay,
    }),
    { scheduled: 0, deductions: 0, overtime: 0, total: 0 },
  ), [preview]);

  const currency = preview[0]?.currencyCode ?? 'MXN';
  const hasUnconfigured = preview.some(item => !item.configured);
  const openShifts = preview.reduce((sum, item) => sum + item.openShifts, 0);
  const unconfiguredCount = settings.filter(item => !item.configured).length;
  const paidHistorical = runs.reduce((sum, run) => sum + run.paidAmount, 0);
  const pendingHistorical = runs.reduce((sum, run) => sum + (run.status === 'voided' ? 0 : Math.max(0, run.totalAmount - run.paidAmount)), 0);
  const latestRun = runs[0] ?? null;

  const closeRun = (): void => {
    if (preview.length === 0) {
      Alert.alert('Genera el corte', 'Primero genera la vista previa del periodo.');
      return;
    }
    if (hasUnconfigured) {
      Alert.alert('Configuración incompleta', 'Todos los empleados activos deben tener sueldo configurado.');
      return;
    }
    if (openShifts > 0) {
      Alert.alert('Hay jornadas abiertas', 'Corrige o cierra las jornadas abiertas antes de cerrar la nómina.');
      return;
    }

    Alert.alert(
      'Cerrar corte de nómina',
      `Se congelará el periodo ${startDate} a ${endDate} por ${money(totals.total, currency)}.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar corte',
          onPress: () => {
            void (async () => {
              try {
                setClosing(true);
                const runId = await closeAttendancePayrollRun({ startDate, endDate, notes });
                setNotes('');
                await loadRuns();
                await loadRunDetail(runId);
                Alert.alert('Corte cerrado', 'La nómina quedó congelada y ya puedes registrar los pagos individuales.');
              } catch (error) {
                Alert.alert('No se pudo cerrar el corte', error instanceof Error ? error.message : 'Ocurrió un error.');
              } finally {
                setClosing(false);
              }
            })();
          },
        },
      ],
    );
  };

  const beginPayment = (item: AttendancePayrollRunItem): void => {
    setPaymentItemId(item.itemId);
    setPaymentMethod('cash');
    setPaymentReference('');
  };

  const confirmPayment = async (item: AttendancePayrollRunItem): Promise<void> => {
    if (!selectedRun || item.paymentStatus === 'paid') return;

    if ((paymentMethod === 'transfer' || paymentMethod === 'card') && paymentReference.trim().length < 3) {
      Alert.alert('Referencia obligatoria', 'Captura la referencia o folio del pago.');
      return;
    }

    if (paymentMethod === 'transfer') {
      const bank = bankAccounts.find(account => account.userId === item.userId);
      if (!bank?.clabe || bank.clabe.length !== 18) {
        Alert.alert('Faltan datos bancarios', 'Registra una CLABE válida para este empleado antes de marcar el pago por transferencia.');
        return;
      }
    }

    Alert.alert(
      'Confirmar pago',
      `Vas a registrar ${money(item.totalPay, selectedRun.currencyCode)} para ${item.employeeName} mediante ${paymentMethodLabel(paymentMethod)}. Esta acción quedará auditada.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Registrar pago',
          onPress: () => {
            void (async () => {
              try {
                setPayingItemId(item.itemId);
                await markAttendancePayrollItemPaid({
                  itemId: item.itemId,
                  paymentMethod,
                  paymentReference,
                });
                await Promise.all([loadRunDetail(selectedRun.id), loadRuns()]);
                setPaymentItemId(null);
                setPaymentReference('');
                Alert.alert('Pago registrado', `El recibo de ${item.employeeName} quedó marcado como pagado.`);
              } catch (error) {
                Alert.alert('No se pudo registrar el pago', error instanceof Error ? error.message : 'Ocurrió un error.');
              } finally {
                setPayingItemId(null);
              }
            })();
          },
        },
      ],
    );
  };

  const voidRun = (): void => {
    if (!selectedRun) return;
    if (voidReason.trim().length < 5) {
      Alert.alert('Motivo obligatorio', 'Escribe al menos 5 caracteres para explicar la anulación.');
      return;
    }

    Alert.alert(
      'Anular corte',
      'El corte permanecerá en el historial, pero quedará marcado como ANULADO. No se puede anular si ya tiene pagos.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Anular',
          style: 'destructive',
          onPress: () => {
            void (async () => {
              try {
                setVoiding(true);
                await voidAttendancePayrollRun({ payrollRunId: selectedRun.id, reason: voidReason });
                await Promise.all([loadRunDetail(selectedRun.id), loadRuns()]);
                setVoidReason('');
                Alert.alert('Corte anulado', 'La anulación quedó registrada con su motivo.');
              } catch (error) {
                Alert.alert('No se pudo anular', error instanceof Error ? error.message : 'Ocurrió un error.');
              } finally {
                setVoiding(false);
              }
            })();
          },
        },
      ],
    );
  };

  const receiptText = (item: AttendancePayrollRunItem): string => {
    if (!selectedRun) return '';
    return [
      'DORIAN POS · RECIBO DE NÓMINA',
      `Folio: ${selectedRun.id.slice(0, 8).toUpperCase()}-${item.itemId.slice(0, 8).toUpperCase()}`,
      `Periodo: ${selectedRun.startDate} a ${selectedRun.endDate}`,
      `Empleado: ${item.employeeName}`,
      `Puesto: ${item.employeeRole}`,
      `Sueldo base: ${money(item.baseRate, selectedRun.currencyCode)} (${basisLabel(item.payBasis)})`,
      `Días programados: ${item.scheduledDays}`,
      `Días trabajados: ${item.workedDays}`,
      `Ausencias pagadas: ${item.paidLeaveDays}`,
      `Faltas: ${item.absentDays}`,
      `Retardo: ${item.lateMinutes} min`,
      `Salida anticipada: ${item.earlyLeaveMinutes} min`,
      `Horas extra: ${item.overtimeMinutes} min`,
      `Pago programado: ${money(item.scheduledPay, selectedRun.currencyCode)}`,
      `Descuento faltas: -${money(item.absenceDeduction, selectedRun.currencyCode)}`,
      `Descuento retardos: -${money(item.lateDeduction, selectedRun.currencyCode)}`,
      `Descuento salidas anticipadas: -${money(item.earlyLeaveDeduction, selectedRun.currencyCode)}`,
      `Pago horas extra: +${money(item.overtimePay, selectedRun.currencyCode)}`,
      `TOTAL: ${money(item.totalPay, selectedRun.currencyCode)}`,
      `Estado: ${item.paymentStatus === 'paid' ? 'PAGADO' : 'PENDIENTE'}`,
      item.paidAt ? `Fecha de pago: ${formatDateTime(item.paidAt)}` : '',
      item.paymentMethod ? `Método: ${paymentMethodLabel(item.paymentMethod)}` : '',
      item.paymentReference ? `Referencia: ${item.paymentReference}` : '',
      item.paidByName ? `Registrado por: ${item.paidByName}` : '',
      '',
      'Firma del empleado: ______________________________',
    ].filter(Boolean).join('\n');
  };

  const resendReceiptEmail = async (item: AttendancePayrollRunItem): Promise<void> => {
    try {
      setEmailingItemId(item.itemId);
      await sendPayrollReceiptEmail(item.itemId);
      Alert.alert('Correo enviado', `El recibo se envió al correo de ${item.employeeName}.`);
    } catch (error) {
      Alert.alert('No se pudo enviar', error instanceof Error ? error.message : 'Ocurrió un error.');
    } finally {
      setEmailingItemId(null);
    }
  };

  const printOrShareReceipt = async (item: AttendancePayrollRunItem): Promise<void> => {
    if (!selectedRun) return;
    const receipt = receiptText(item);

    if (Platform.OS === 'web') {
      try {
        const browser = globalThis as any;
        const popup = browser.window?.open('', '_blank', 'width=760,height=900');
        if (!popup) throw new Error('El navegador bloqueó la ventana de impresión.');
        const escape = (value: string): string => value
          .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
        popup.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Recibo ${escape(item.employeeName)}</title><style>body{font-family:Arial,sans-serif;margin:0;color:#111}.sheet{max-width:720px;margin:30px auto;padding:32px;border:1px solid #ddd}.top{display:flex;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:14px;margin-bottom:20px}.brand{font-size:22px;font-weight:800}.muted{color:#666;font-size:12px}.row{display:flex;justify-content:space-between;gap:20px;padding:6px 0}.total{font-size:22px;font-weight:900;border-top:2px solid #111;margin-top:14px;padding-top:14px}.signature{margin-top:60px;border-top:1px solid #111;padding-top:8px;width:280px;text-align:center}@media print{.sheet{border:0;margin:0;max-width:none}.no-print{display:none}}</style></head><body><div class="sheet"><div class="top"><div><div class="brand">DORIAN POS</div><div>RECIBO DE NÓMINA</div></div><div class="muted">Folio ${escape(selectedRun.id.slice(0,8).toUpperCase())}-${escape(item.itemId.slice(0,8).toUpperCase())}</div></div><div class="row"><b>Empleado</b><span>${escape(item.employeeName)}</span></div><div class="row"><b>Puesto</b><span>${escape(item.employeeRole)}</span></div><div class="row"><b>Periodo</b><span>${escape(selectedRun.startDate)} a ${escape(selectedRun.endDate)}</span></div><div class="row"><b>Sueldo base</b><span>${escape(money(item.baseRate, selectedRun.currencyCode))} · ${escape(basisLabel(item.payBasis))}</span></div><hr/><div class="row"><span>Pago programado</span><span>${escape(money(item.scheduledPay, selectedRun.currencyCode))}</span></div><div class="row"><span>Descuento faltas</span><span>-${escape(money(item.absenceDeduction, selectedRun.currencyCode))}</span></div><div class="row"><span>Descuento retardos</span><span>-${escape(money(item.lateDeduction, selectedRun.currencyCode))}</span></div><div class="row"><span>Descuento salidas</span><span>-${escape(money(item.earlyLeaveDeduction, selectedRun.currencyCode))}</span></div><div class="row"><span>Horas extra (${item.overtimeMinutes} min)</span><span>+${escape(money(item.overtimePay, selectedRun.currencyCode))}</span></div><div class="row total"><span>TOTAL</span><span>${escape(money(item.totalPay, selectedRun.currencyCode))}</span></div><hr/><div class="row"><b>Estado</b><span>${item.paymentStatus === 'paid' ? 'PAGADO' : 'PENDIENTE'}</span></div>${item.paidAt ? `<div class="row"><span>Fecha de pago</span><span>${escape(formatDateTime(item.paidAt))}</span></div>` : ''}${item.paymentMethod ? `<div class="row"><span>Método</span><span>${escape(paymentMethodLabel(item.paymentMethod))}</span></div>` : ''}${item.paymentReference ? `<div class="row"><span>Referencia</span><span>${escape(item.paymentReference)}</span></div>` : ''}<div class="signature">Firma del empleado</div><p class="muted">Documento generado desde el snapshot histórico del corte. Imprimir o guardar como PDF desde el navegador.</p><button class="no-print" onclick="window.print()">Imprimir / Guardar PDF</button></div></body></html>`);
        popup.document.close();
        return;
      } catch (error) {
        Alert.alert('No se pudo imprimir', error instanceof Error ? error.message : 'Ocurrió un error.');
        return;
      }
    }

    try {
      await Share.share({ message: receipt, title: `Recibo ${item.employeeName}` });
    } catch (error) {
      Alert.alert('No se pudo compartir', error instanceof Error ? error.message : 'Ocurrió un error.');
    }
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
      <Text style={[styles.title, { color: theme.text }]}>Nómina</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>Configura sueldos, congela cortes, registra pagos y conserva recibos históricos.</Text>

      <View style={styles.tabRow}>
        {([
          ['summary', 'RESUMEN'],
          ['new', 'NUEVO CORTE'],
          ['history', 'HISTORIAL'],
          ['banking', 'DATOS BANCARIOS'],
        ] as const).map(([key, label]) => (
          <TouchableOpacity key={key} onPress={() => setActiveView(key)} style={[styles.tabButton, { borderColor: activeView === key ? theme.primary : theme.border, backgroundColor: activeView === key ? theme.surfaceAlt : theme.background }]}>
            <Text style={{ color: activeView === key ? theme.primary : theme.textMuted, fontWeight: '900', fontSize: 11 }}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeView === 'summary' ? (
        <>
          <View style={styles.totalRow}>
            <Metric label="PAGADO HISTÓRICO" value={money(paidHistorical, latestRun?.currencyCode ?? 'MXN')} theme={theme} />
            <Metric label="PENDIENTE" value={money(pendingHistorical, latestRun?.currencyCode ?? 'MXN')} theme={theme} strong />
            <Metric label="CORTES" value={String(runs.filter(run => run.status !== 'voided').length)} theme={theme} />
            <Metric label="CONFIGURACIÓN" value={unconfiguredCount === 0 ? 'COMPLETA' : `${unconfiguredCount} PENDIENTE(S)`} theme={theme} />
          </View>
          {latestRun ? (
            <TouchableOpacity onPress={() => { setActiveView('history'); void loadRunDetail(latestRun.id); }} style={[styles.runRow, { borderColor: theme.border, backgroundColor: theme.background }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.employeeName, { color: theme.text }]}>Último corte · {latestRun.startDate} → {latestRun.endDate}</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>{statusLabel(latestRun.status)} · {latestRun.paidEmployeeCount}/{latestRun.employeeCount} pagados</Text>
              </View>
              <Text style={[styles.itemTotal, { color: theme.primary }]}>{money(latestRun.totalAmount, latestRun.currencyCode)}</Text>
            </TouchableOpacity>
          ) : <Text style={[styles.subtitle, { color: theme.textMuted }]}>Todavía no hay cortes de nómina.</Text>}
          {unconfiguredCount > 0 ? <Text style={[styles.warning, { color: theme.danger }]}>⚠️ Hay {unconfiguredCount} empleado(s) sin configuración salarial.</Text> : null}
        </>
      ) : null}

      {activeView === 'new' ? (
        <>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>CONFIGURACIÓN POR EMPLEADO</Text>
      {settingsLoading ? (
        <ActivityIndicator color={theme.primary} />
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={styles.employeeList}>
          {settings.map(setting => (
            <View key={setting.userId} style={[styles.employeeCard, { backgroundColor: theme.background, borderColor: setting.configured ? theme.border : theme.primary }]}>
              <Text style={[styles.employeeName, { color: theme.text }]}>{setting.employeeName}</Text>
              <Text style={[styles.employeeRole, { color: theme.textMuted }]}>{setting.employeeRole.toUpperCase()} {setting.configured ? '· CONFIGURADO' : '· PENDIENTE'}</Text>

              <View style={styles.basisRow}>
                {(['hourly', 'daily', 'weekly'] as PayrollPayBasis[]).map(basis => (
                  <TouchableOpacity key={basis} onPress={() => updateSetting(setting.userId, 'payBasis', basis)} style={[styles.basisButton, { borderColor: setting.payBasis === basis ? theme.primary : theme.border, backgroundColor: setting.payBasis === basis ? theme.surfaceAlt : theme.surface }]}>
                    <Text style={{ color: setting.payBasis === basis ? theme.primary : theme.textMuted, fontWeight: '800', fontSize: 11 }}>{basisLabel(basis)}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={[styles.label, { color: theme.textMuted }]}>SUELDO BASE</Text>
              <TextInput keyboardType="decimal-pad" value={String(setting.baseRate)} onChangeText={value => updateSetting(setting.userId, 'baseRate', parseNumber(value))} style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]} />

              {setting.payBasis === 'weekly' ? (
                <>
                  <Text style={[styles.label, { color: theme.textMuted }]}>DÍAS PAGADOS POR SEMANA</Text>
                  <TextInput keyboardType="number-pad" value={String(setting.weeklyPaidDays)} onChangeText={value => updateSetting(setting.userId, 'weeklyPaidDays', Math.max(1, Math.min(7, Math.round(parseNumber(value, 6)))))} style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]} />
                </>
              ) : null}

              <Text style={[styles.label, { color: theme.textMuted }]}>MULTIPLICADOR HORA EXTRA</Text>
              <TextInput keyboardType="decimal-pad" value={String(setting.overtimeMultiplier)} onChangeText={value => updateSetting(setting.userId, 'overtimeMultiplier', parseNumber(value, 2))} style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]} />

              {([
                ['deductAbsences', 'Descontar faltas'],
                ['deductLate', 'Descontar retardos'],
                ['deductEarlyLeave', 'Descontar salida anticipada'],
                ['payJustifiedAbsence', 'Pagar falta justificada'],
                ['payVacation', 'Pagar vacaciones'],
                ['payMedicalLeave', 'Pagar incapacidad'],
                ['payPermission', 'Pagar permiso'],
              ] as Array<[keyof AttendancePayrollSetting, string]>).map(([key, label]) => (
                <View key={String(key)} style={styles.switchRow}>
                  <Text style={[styles.switchLabel, { color: theme.text }]}>{label}</Text>
                  <Switch value={Boolean(setting[key])} onValueChange={value => updateSetting(setting.userId, key, value as never)} trackColor={{ true: theme.primary }} />
                </View>
              ))}

              <TouchableOpacity disabled={savingUserId === setting.userId} onPress={() => void saveSetting(setting)} style={[styles.saveButton, { backgroundColor: theme.primary, opacity: savingUserId === setting.userId ? 0.55 : 1 }]}>
                <Text style={{ color: theme.onPrimary, fontWeight: '900' }}>{savingUserId === setting.userId ? 'GUARDANDO...' : 'GUARDAR'}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      <Text style={[styles.sectionTitle, { color: theme.text }]}>NUEVO CORTE</Text>
      <View style={styles.filtersRow}>
        <View style={styles.dateField}><DateCalendarField label="Desde" value={startDate} onChange={setStartDate} maximumDate={endDate} /></View>
        <View style={styles.dateField}><DateCalendarField label="Hasta" value={endDate} onChange={setEndDate} minimumDate={startDate} /></View>
        <TouchableOpacity disabled={previewLoading} onPress={() => void generatePreview()} style={[styles.generateButton, { backgroundColor: theme.primary, opacity: previewLoading ? 0.55 : 1 }]}><Text style={{ color: theme.onPrimary, fontWeight: '900' }}>{previewLoading ? 'CALCULANDO...' : 'CALCULAR'}</Text></TouchableOpacity>
      </View>
      {previewError ? <Text style={[styles.warning, { color: theme.danger }]}>{previewError}</Text> : null}

      {preview.length > 0 ? (
        <>
          <View style={styles.totalRow}>
            <Metric label="PROGRAMADO" value={money(totals.scheduled, currency)} theme={theme} />
            <Metric label="DESCUENTOS" value={money(totals.deductions, currency)} theme={theme} />
            <Metric label="HORAS EXTRA" value={money(totals.overtime, currency)} theme={theme} />
            <Metric label="TOTAL" value={money(totals.total, currency)} theme={theme} strong />
          </View>
          {hasUnconfigured ? <Text style={[styles.warning, { color: theme.primary }]}>⚠️ Hay empleados sin configuración de nómina.</Text> : null}
          {openShifts > 0 ? <Text style={[styles.warning, { color: theme.primary }]}>⚠️ Hay {openShifts} jornada(s) abierta(s).</Text> : null}

          {preview.map(item => (
            <View key={item.userId} style={[styles.previewRow, { borderColor: theme.border, backgroundColor: theme.background }]}>
              <View style={{ flex: 1, minWidth: 180 }}>
                <Text style={[styles.employeeName, { color: theme.text }]}>{item.employeeName}</Text>
                <Text style={[styles.employeeRole, { color: theme.textMuted }]}>{basisLabel(item.payBasis)} · base {money(item.baseRate, item.currencyCode)}</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>{item.scheduledDays} programados · {item.workedDays} asistidos · {item.absentDays} faltas · {item.paidLeaveDays} incidencias pagadas</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>Retardo {item.lateMinutes} min · salida anticipada {item.earlyLeaveMinutes} min · extra {item.overtimeMinutes} min</Text>
              </View>
              <MoneyBreakdown item={item} theme={theme} />
            </View>
          ))}

          <TextInput value={notes} onChangeText={setNotes} placeholder="Notas del corte (opcional)" placeholderTextColor={theme.textMuted} multiline style={[styles.notes, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]} />
          <TouchableOpacity disabled={closing || hasUnconfigured || openShifts > 0} onPress={closeRun} style={[styles.closeButton, { backgroundColor: theme.primary, opacity: closing || hasUnconfigured || openShifts > 0 ? 0.5 : 1 }]}><Text style={{ color: theme.onPrimary, fontWeight: '900' }}>{closing ? 'CERRANDO...' : 'CERRAR Y CONGELAR CORTE'}</Text></TouchableOpacity>
        </>
      ) : null}

        </>
      ) : null}

      {activeView === 'history' ? (
        <>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>CORTES HISTÓRICOS</Text>
      {runs.length === 0 ? (
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>Todavía no hay cortes cerrados.</Text>
      ) : runs.map(run => (
        <TouchableOpacity key={run.id} onPress={() => void loadRunDetail(run.id)} style={[styles.runRow, { borderColor: theme.border, backgroundColor: selectedRun?.id === run.id ? theme.surfaceAlt : 'transparent' }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.employeeName, { color: theme.text }]}>{run.startDate} → {run.endDate}</Text>
            <Text style={[styles.detail, { color: theme.textMuted }]}>{statusLabel(run.status)} · {run.paidEmployeeCount}/{run.employeeCount} pagados · creado por {run.createdByName}</Text>
            <Text style={[styles.detail, { color: theme.textMuted }]}>Pagado {money(run.paidAmount, run.currencyCode)} de {money(run.totalAmount, run.currencyCode)}</Text>
            {run.voidReason ? <Text style={[styles.warning, { color: theme.primary }]}>Motivo: {run.voidReason}</Text> : null}
          </View>
          <Text style={[styles.itemTotal, { color: theme.primary }]}>{money(run.totalAmount, run.currencyCode)}</Text>
        </TouchableOpacity>
      ))}

      {detailLoading ? <ActivityIndicator color={theme.primary} /> : null}

      {selectedRun ? (
        <View style={[styles.detailCard, { borderColor: theme.border, backgroundColor: theme.background }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>DETALLE DEL CORTE · {statusLabel(selectedRun.status)}</Text>
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>{selectedRun.startDate} → {selectedRun.endDate} · {money(selectedRun.totalAmount, selectedRun.currencyCode)}</Text>
          <Text style={[styles.detail, { color: theme.textMuted }]}>Creado por {selectedRun.createdByName} · {formatDateTime(selectedRun.createdAt)}</Text>
          {selectedRun.notes ? <Text style={[styles.detail, { color: theme.textMuted }]}>Notas: {selectedRun.notes}</Text> : null}
          {selectedRun.status === 'voided' ? (
            <Text style={[styles.warning, { color: theme.primary }]}>Anulado por {selectedRun.voidedByName ?? 'administrador'} el {formatDateTime(selectedRun.voidedAt)} · {selectedRun.voidReason}</Text>
          ) : null}

          {selectedRun.items.map(item => (
            <View key={item.itemId} style={[styles.receiptRow, { borderColor: theme.border, backgroundColor: theme.surface }]}>
              <View style={{ flex: 1, minWidth: 210 }}>
                <Text style={[styles.employeeName, { color: theme.text }]}>{item.employeeName}</Text>
                <Text style={[styles.employeeRole, { color: theme.textMuted }]}>{item.employeeRole.toUpperCase()} · {basisLabel(item.payBasis)}</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>{item.scheduledDays} programados · {item.workedDays} asistidos · {item.absentDays} faltas · {item.overtimeMinutes} min extra</Text>
                <Text style={[styles.detail, { color: item.paymentStatus === 'paid' ? theme.primary : theme.textMuted, fontWeight: '800' }]}>
                  {item.paymentStatus === 'paid' ? `PAGADO · ${formatDateTime(item.paidAt)} · ${paymentMethodLabel(item.paymentMethod)}` : 'PENDIENTE DE PAGO'}
                </Text>
                {item.paymentReference ? <Text style={[styles.detail, { color: theme.textMuted }]}>Referencia: {item.paymentReference}</Text> : null}
                {item.paidByName ? <Text style={[styles.detail, { color: theme.textMuted }]}>Registrado por: {item.paidByName}</Text> : null}
              </View>

              <View style={styles.moneyColumn}>
                <Text style={[styles.detail, { color: theme.textMuted }]}>Base: {money(item.scheduledPay, selectedRun.currencyCode)}</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>Faltas: -{money(item.absenceDeduction, selectedRun.currencyCode)}</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>Retardos: -{money(item.lateDeduction, selectedRun.currencyCode)}</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>Salidas: -{money(item.earlyLeaveDeduction, selectedRun.currencyCode)}</Text>
                <Text style={[styles.detail, { color: theme.textMuted }]}>Extra: +{money(item.overtimePay, selectedRun.currencyCode)}</Text>
                <Text style={[styles.itemTotal, { color: theme.primary }]}>{money(item.totalPay, selectedRun.currencyCode)}</Text>
              </View>

              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => void printOrShareReceipt(item)} style={[styles.secondaryButton, { borderColor: theme.primary }]}><Text style={{ color: theme.primary, fontWeight: '900', fontSize: 11 }}>{Platform.OS === 'web' ? 'IMPRIMIR RECIBO' : 'COMPARTIR RECIBO'}</Text></TouchableOpacity>
                <TouchableOpacity disabled={emailingItemId === item.itemId} onPress={() => void resendReceiptEmail(item)} style={[styles.secondaryButton, { borderColor: theme.primary }]}><Text style={{ color: theme.primary, fontWeight: '900', fontSize: 11 }}>{emailingItemId === item.itemId ? 'ENVIANDO...' : 'ENVIAR POR CORREO'}</Text></TouchableOpacity>
                {selectedRun.status !== 'voided' && item.paymentStatus !== 'paid' ? (
                  <TouchableOpacity onPress={() => beginPayment(item)} style={[styles.primarySmallButton, { backgroundColor: theme.primary }]}><Text style={{ color: theme.onPrimary, fontWeight: '900', fontSize: 11 }}>REGISTRAR PAGO</Text></TouchableOpacity>
                ) : null}
              </View>

              {paymentItemId === item.itemId ? (
                <View style={[styles.paymentPanel, { borderColor: theme.border, backgroundColor: theme.background }]}>
                  <Text style={[styles.label, { color: theme.textMuted }]}>MÉTODO DE PAGO</Text>
                  <View style={styles.basisRow}>
                    {(['cash', 'transfer', 'card', 'other'] as PayrollPaymentMethod[]).map(method => (
                      <TouchableOpacity key={method} onPress={() => setPaymentMethod(method)} style={[styles.basisButton, { borderColor: paymentMethod === method ? theme.primary : theme.border, backgroundColor: paymentMethod === method ? theme.surfaceAlt : theme.surface }]}><Text style={{ color: paymentMethod === method ? theme.primary : theme.textMuted, fontWeight: '800', fontSize: 11 }}>{paymentMethodLabel(method)}</Text></TouchableOpacity>
                    ))}
                  </View>
                  {paymentMethod === 'transfer' ? (() => {
                    const bank = bankAccounts.find(account => account.userId === item.userId);
                    return bank?.clabe ? (
                      <View style={[styles.bankHint, { borderColor: theme.primary, backgroundColor: theme.surface }]}>
                        <Text style={[styles.detail, { color: theme.text }]}>🏦 {bank.bankName || 'Banco'} · {bank.accountHolder || item.employeeName}</Text>
                        <Text style={[styles.bankClabe, { color: theme.primary }]}>CLABE {bank.clabe}</Text>
                        {bank.accountNumber ? <Text style={[styles.detail, { color: theme.textMuted }]}>Cuenta: {bank.accountNumber}</Text> : null}
                      </View>
                    ) : <Text style={[styles.warning, { color: theme.danger }]}>⚠️ Este empleado no tiene CLABE registrada.</Text>;
                  })() : null}
                  <TextInput value={paymentReference} onChangeText={setPaymentReference} placeholder={paymentMethod === 'cash' || paymentMethod === 'other' ? 'Referencia / nota (opcional)' : 'Referencia / folio (obligatorio)'} placeholderTextColor={theme.textMuted} style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]} />
                  <View style={styles.actionRow}>
                    <TouchableOpacity onPress={() => setPaymentItemId(null)} style={[styles.secondaryButton, { borderColor: theme.border }]}><Text style={{ color: theme.textMuted, fontWeight: '900' }}>CANCELAR</Text></TouchableOpacity>
                    <TouchableOpacity disabled={payingItemId === item.itemId} onPress={() => void confirmPayment(item)} style={[styles.primarySmallButton, { backgroundColor: theme.primary, opacity: payingItemId === item.itemId ? 0.5 : 1 }]}><Text style={{ color: theme.onPrimary, fontWeight: '900' }}>{payingItemId === item.itemId ? 'GUARDANDO...' : 'CONFIRMAR PAGO'}</Text></TouchableOpacity>
                  </View>
                </View>
              ) : null}
            </View>
          ))}

          {selectedRun.status === 'closed' ? (
            <View style={[styles.voidPanel, { borderColor: theme.border }]}>
              <Text style={[styles.label, { color: theme.textMuted }]}>ANULAR CORTE</Text>
              <Text style={[styles.detail, { color: theme.textMuted }]}>Solo puede anularse mientras ningún recibo haya sido pagado. El corte permanece en el historial.</Text>
              <TextInput value={voidReason} onChangeText={setVoidReason} placeholder="Motivo obligatorio" placeholderTextColor={theme.textMuted} multiline style={[styles.notes, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]} />
              <TouchableOpacity disabled={voiding} onPress={voidRun} style={[styles.dangerButton, { borderColor: theme.primary }]}><Text style={{ color: theme.primary, fontWeight: '900' }}>{voiding ? 'ANULANDO...' : 'ANULAR CORTE'}</Text></TouchableOpacity>
            </View>
          ) : null}
        </View>
      ) : null}
        </>
      ) : null}

      {activeView === 'banking' ? <AdminEmployeeBankAccounts /> : null}
    </View>
  );
}

function MoneyBreakdown({ item, theme }: { item: AttendancePayrollPreviewItem; theme: any }) {
  return (
    <View style={styles.moneyColumn}>
      <Text style={[styles.detail, { color: theme.textMuted }]}>Base: {money(item.scheduledPay, item.currencyCode)}</Text>
      <Text style={[styles.detail, { color: theme.textMuted }]}>Faltas: -{money(item.absenceDeduction, item.currencyCode)}</Text>
      <Text style={[styles.detail, { color: theme.textMuted }]}>Retardos: -{money(item.lateDeduction, item.currencyCode)}</Text>
      <Text style={[styles.detail, { color: theme.textMuted }]}>Salidas: -{money(item.earlyLeaveDeduction, item.currencyCode)}</Text>
      <Text style={[styles.detail, { color: theme.textMuted }]}>Extra: +{money(item.overtimePay, item.currencyCode)}</Text>
      <Text style={[styles.itemTotal, { color: theme.primary }]}>{money(item.totalPay, item.currencyCode)}</Text>
    </View>
  );
}

function Metric({ label, value, theme, strong = false }: { label: string; value: string; theme: any; strong?: boolean }) {
  return (
    <View style={[styles.metric, { borderColor: theme.border, backgroundColor: theme.background }]}>
      <Text style={[styles.label, { color: theme.textMuted }]}>{label}</Text>
      <Text style={{ color: strong ? theme.primary : theme.text, fontSize: strong ? 20 : 16, fontWeight: '900' }}>{value}</Text>
    </View>
  );
}
