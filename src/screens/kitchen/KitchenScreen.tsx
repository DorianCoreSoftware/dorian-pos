import { withAlpha } from '../../theme/brandStyles';

import { useBusiness } from '../../context/BusinessContext';

import 'expo-sqlite/localStorage/install';

import React, {
  useEffect,
  useState,
} from 'react';

import {
  Alert,
  FlatList,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';



import {
  cancelOrder,
  deliverOrder,
  markOrderReady,
  setOrderItemPrepared,
  startPreparingOrder,
} from '../../services/orderService';

import {
  getOrderPaymentState,
  refundOrderOverpayment,
  registerCombinedOrderPayment,
  registerOrderPayment,
} from '../../services/paymentService';

import {
  getOrCreateOrderPromoCoupon,
  PromoCoupon,
} from '../../services/promoService';

import {
  printDeliveryDispatchTicket,
  printOrderTicket,
} from '../../services/printerService';

import {
  Cart,
  CartItem,
  KitchenOrder,
  KitchenOrderItem,
  KitchenOrderItemComponent,
  OrderPaymentState,
  PaymentMethod,
  Product,
} from '../../types';

import {
  isDeliveryProduct,
} from '../../Utils/delivery';

import {
  getOrderTrackingCode,
} from '../../Utils/orderTracking';



import {
  styles,
} from '../../../App.styles';
import { getModifierGroupLabel } from '../../Utils/modifierGroup';
import { useCurrency } from '../../hooks/useCurrency';
import { PaymentModal } from '../../components/payment-modal/PaymentModal';

const KITCHEN_ZOOM_STORAGE_KEY =
  'dorian:kitchen:zoom';

const KITCHEN_ZOOM_LEVELS = [
  1,
  1.15,
  1.3,
  1.45,
  1.6,
] as const;

interface KitchenProps {
  pendingOrders:
  KitchenOrder[];

  setPendingOrders:
  React.Dispatch<
    React.SetStateAction<
      KitchenOrder[]
    >
  >;

  editingOrderId:
  string | null;

  setEditingOrderId:
  React.Dispatch<
    React.SetStateAction<
      string | null
    >
  >;

  setCart:
  React.Dispatch<
    React.SetStateAction<
      Cart
    >
  >;

  setActiveTab: (
    tab:
      | 'pos'
      | 'kitchen',
  ) => void;
}

export function KitchenScreen({
  pendingOrders,
  setPendingOrders,
  editingOrderId,
  setEditingOrderId,
  setCart,
  setActiveTab,
}: KitchenProps) {
  const { theme: businessTheme } = useBusiness();

  const {
    currencyCode,
    formatCurrency,
  } = useCurrency();

  const [
    paymentOrder,
    setPaymentOrder,
  ] =
    useState<KitchenOrder | null>(
      null,
    );

  const [
    paymentIntent,
    setPaymentIntent,
  ] = useState<
    'advance' | 'final'
  >('final');

  const [
    productInfo,
    setProductInfo,
  ] = useState<{
    name: string;
    description:
      string | null;
  } | null>(
    null,
  );

  const [
    isProcessingPayment,
    setIsProcessingPayment,
  ] =
    useState(false);

  const [
    financialByOrderId,
    setFinancialByOrderId,
  ] = useState<Record<string, OrderPaymentState>>({});

  const [
    verificationOrder,
    setVerificationOrder,
  ] = useState<KitchenOrder | null>(null);

  const [
    verificationAction,
    setVerificationAction,
  ] = useState<
    'finalize' | 'ready_for_delivery' | 'combined'
  >(
    'finalize',
  );

  const [
    verificationCheckedIds,
    setVerificationCheckedIds,
  ] = useState<Set<string>>(() => new Set());

  const [
    isSavingVerification,
    setIsSavingVerification,
  ] = useState(false);

  const [
    paymentAmountDue,
    setPaymentAmountDue,
  ] = useState(0);


  const [
    combinePaymentMode,
    setCombinePaymentMode,
  ] = useState(false);

  const [
    selectedCombinedOrderIds,
    setSelectedCombinedOrderIds,
  ] = useState<Set<string>>(
    () => new Set(),
  );

  const [
    combinedPaymentOrders,
    setCombinedPaymentOrders,
  ] = useState<KitchenOrder[]>([]);

  const [
    combinedVerificationOrderIds,
    setCombinedVerificationOrderIds,
  ] = useState<string[]>([]);

  const [
    combinedVerificationIndex,
    setCombinedVerificationIndex,
  ] = useState<number | null>(null);

  const [
    kitchenZoom,
    setKitchenZoom,
  ] = useState(1);

  const [
    kitchenZoomLoaded,
    setKitchenZoomLoaded,
  ] = useState(false);

  const zoomFont = (
    size: number,
  ): number =>
    Math.round(size * kitchenZoom);

  const kitchenZoomIndex =
    KITCHEN_ZOOM_LEVELS.findIndex(
      level =>
        Math.abs(level - kitchenZoom) <
        0.001,
    );

  const changeKitchenZoom = (
    direction: -1 | 1,
  ): void => {
    const currentIndex =
      kitchenZoomIndex >= 0
        ? kitchenZoomIndex
        : 0;

    const nextIndex =
      Math.max(
        0,
        Math.min(
          KITCHEN_ZOOM_LEVELS.length - 1,
          currentIndex + direction,
        ),
      );

    setKitchenZoom(
      KITCHEN_ZOOM_LEVELS[nextIndex],
    );
  };

  useEffect(() => {
    let active = true;

    const restoreKitchenZoom =
      async (): Promise<void> => {
        try {
          const storedZoom =
            globalThis.localStorage
              ?.getItem(
                KITCHEN_ZOOM_STORAGE_KEY,
              );

          const parsedZoom =
            Number(storedZoom);

          if (
            active &&
            KITCHEN_ZOOM_LEVELS.some(
              level =>
                Math.abs(
                  level - parsedZoom,
                ) < 0.001,
            )
          ) {
            setKitchenZoom(parsedZoom);
          }
        } catch (error) {
          console.warn(
            'No se pudo restaurar el zoom de Cocina:',
            error,
          );
        } finally {
          if (active) {
            setKitchenZoomLoaded(true);
          }
        }
      };

    void restoreKitchenZoom();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!kitchenZoomLoaded) {
      return;
    }

    try {
      globalThis.localStorage
        ?.setItem(
          KITCHEN_ZOOM_STORAGE_KEY,
          String(kitchenZoom),
        );
    } catch (error) {
      console.warn(
        'No se pudo guardar el zoom de Cocina:',
        error,
      );
    }
  }, [
    kitchenZoom,
    kitchenZoomLoaded,
  ]);

  useEffect(() => {
    let active = true;

    const refreshFinancialStates =
      async (): Promise<void> => {
        const entries =
          await Promise.all(
            pendingOrders.map(
              async order => {
                try {
                  const state =
                    await getOrderPaymentState(
                      order.id,
                    );

                  return [
                    order.id,
                    state,
                  ] as const;
                } catch (error) {
                  console.error(
                    'No se pudo consultar el saldo de la orden:',
                    order.id,
                    error,
                  );

                  return null;
                }
              },
            ),
          );

        if (!active) {
          return;
        }

        setFinancialByOrderId(
          Object.fromEntries(
            entries.filter(
              (entry): entry is readonly [string, OrderPaymentState] =>
                entry !== null,
            ),
          ),
        );
      };

    void refreshFinancialStates();

    return () => {
      active = false;
    };
  }, [pendingOrders]);

  const handleDeliverPaidOrder =
    async (
      order: KitchenOrder,
    ): Promise<void> => {
      try {
        await deliverOrder(
          order.id,
        );

        removeOrderFromPendingList(
          order.id,
        );



        if (
          editingOrderId ===
          order.id
        ) {
          clearEditingOrder();
        }
      } catch (error) {
        console.error(
          'Error al entregar la orden pagada:',
          error,
        );

        Alert.alert(
          'Error',
          error instanceof Error
            ? error.message
            : 'No se pudo entregar la orden.',
        );
      }
    };

  const updateFinancialState = (
    state: OrderPaymentState,
  ): void => {
    setFinancialByOrderId(
      current => ({
        ...current,
        [state.orderId]: state,
      }),
    );
  };

  const isOrderEligibleForCombinedPayment = (
    order: KitchenOrder,
  ): boolean => {
    const financialState =
      financialByOrderId[order.id];

    return Boolean(
      financialState &&
      financialState.balanceDue > 0 &&
      financialState.creditDue <= 0 &&
      (
        order.status === 'ready' ||
        order.status === 'on_the_way'
      ),
    );
  };

  const selectedCombinedOrders =
    pendingOrders.filter(order =>
      selectedCombinedOrderIds.has(order.id),
    );

  const selectedCombinedTotal =
    selectedCombinedOrders.reduce(
      (total, order) =>
        total +
        (financialByOrderId[order.id]?.balanceDue ?? 0),
      0,
    );

  const resetCombinedPayment = (): void => {
    setCombinePaymentMode(false);
    setSelectedCombinedOrderIds(new Set());
    setCombinedPaymentOrders([]);
    setCombinedVerificationOrderIds([]);
    setCombinedVerificationIndex(null);

    if (verificationAction === 'combined') {
      setVerificationOrder(null);
      setVerificationCheckedIds(new Set());
    }
  };

  const handleToggleCombinedOrder = (
    order: KitchenOrder,
  ): void => {
    if (!isOrderEligibleForCombinedPayment(order)) {
      Alert.alert(
        'Pedido no disponible',
        'Para combinar el cobro, el pedido debe estar listo, tener saldo pendiente y no tener saldo a favor.',
      );
      return;
    }

    setSelectedCombinedOrderIds(current => {
      const next = new Set(current);
      if (next.has(order.id)) {
        next.delete(order.id);
      } else {
        next.add(order.id);
      }
      return next;
    });
  };

  const handleOpenCombinedPayment = (): void => {
    const orders = pendingOrders.filter(order =>
      selectedCombinedOrderIds.has(order.id) &&
      isOrderEligibleForCombinedPayment(order),
    );

    if (orders.length < 2) {
      Alert.alert(
        'Selecciona al menos dos pedidos',
        'Marca dos o más pedidos listos que quieras cobrar juntos.',
      );
      return;
    }

    // El cobro combinado siempre pasa primero por la verificación
    // manual de cada ticket, respetando el mismo orden visual de Cocina.
    setCombinedPaymentOrders([]);
    setCombinedVerificationOrderIds(
      orders.map(order => order.id),
    );
    setCombinedVerificationIndex(0);
    setVerificationAction('combined');
    setVerificationOrder(orders[0]);
    setVerificationCheckedIds(
      new Set(
        orders[0].order_items
          .filter(line => line.is_prepared)
          .map(line => line.id),
      ),
    );
  };

  const handleOpenPayment =
    async (
      order: KitchenOrder,
      intent:
        'advance' | 'final',
    ): Promise<void> => {
      try {
        const state =
          await getOrderPaymentState(
            order.id,
          );

        updateFinancialState(
          state,
        );

        if (state.creditDue > 0) {
          Alert.alert(
            'Saldo a favor del cliente',
            `Hay ${formatCurrency(
              state.creditDue,
            )} por devolver antes de cerrar el pedido.`,
          );
          return;
        }

        if (state.balanceDue <= 0) {
          if (intent === 'final') {
            await handleDeliverPaidOrder(
              order,
            );
          } else {
            Alert.alert(
              'Pedido cubierto',
              'El pedido no tiene saldo pendiente.',
            );
          }
          return;
        }

        setPaymentIntent(intent);
        setPaymentAmountDue(
          state.balanceDue,
        );
        setPaymentOrder(order);
      } catch (error) {
        console.error(
          'Error al consultar el saldo:',
          error,
        );

        Alert.alert(
          'Error',
          error instanceof Error
            ? error.message
            : 'No se pudo consultar el estado financiero del pedido.',
        );
      }
    };

  const handleRequestFinalization = (
    order: KitchenOrder,
  ): void => {
    setVerificationAction('finalize');
    setVerificationOrder(order);
    setVerificationCheckedIds(
      new Set(
        order.order_items
          .filter(line => line.is_prepared)
          .map(line => line.id),
      ),
    );
  };

  const handleRequestReadyForDelivery = (
    order: KitchenOrder,
  ): void => {
    setVerificationAction('ready_for_delivery');
    setVerificationOrder(order);
    setVerificationCheckedIds(
      new Set(
        order.order_items
          .filter(line => line.is_prepared)
          .map(line => line.id),
      ),
    );
  };

  const handleToggleVerificationItem = (
    itemId: string,
  ): void => {
    setVerificationCheckedIds(
      current => {
        const next = new Set(current);
        if (next.has(itemId)) {
          next.delete(itemId);
        } else {
          next.add(itemId);
        }
        return next;
      },
    );
  };

  const handleConfirmVerification =
    async (): Promise<void> => {
      if (
        !verificationOrder ||
        isSavingVerification
      ) {
        return;
      }

      const allChecked =
        verificationOrder.order_items.every(
          line =>
            verificationCheckedIds.has(
              line.id,
            ),
        );

      if (!allChecked) {
        Alert.alert(
          'Faltan productos',
          'Asegúrate de que todos los productos estén listos antes de continuar.',
        );
        return;
      }

      try {
        setIsSavingVerification(true);

        const pendingLines =
          verificationOrder.order_items.filter(
            line => !line.is_prepared,
          );

        await Promise.all(
          pendingLines.map(
            line =>
              setOrderItemPrepared(
                line.id,
                true,
              ),
          ),
        );

        const updatedOrder: KitchenOrder = {
          ...verificationOrder,
          order_items:
            verificationOrder.order_items.map(
              line => ({
                ...line,
                is_prepared: true,
                prepared_at:
                  line.prepared_at ??
                  new Date().toISOString(),
              }),
            ),
        };

        setPendingOrders(
          current =>
            current.map(
              order =>
                order.id === updatedOrder.id
                  ? updatedOrder
                  : order,
            ),
        );

        if (verificationAction === 'combined') {
          const currentIndex =
            combinedVerificationIndex ?? 0;

          const nextIndex =
            currentIndex + 1;

          if (
            nextIndex <
            combinedVerificationOrderIds.length
          ) {
            const nextOrderId =
              combinedVerificationOrderIds[nextIndex];

            const nextOrder =
              pendingOrders.find(
                order => order.id === nextOrderId,
              ) ?? null;

            if (!nextOrder) {
              throw new Error(
                'No se encontró el siguiente pedido seleccionado para verificar.',
              );
            }

            setCombinedVerificationIndex(nextIndex);
            setVerificationOrder(nextOrder);
            setVerificationCheckedIds(
              new Set(
                nextOrder.order_items
                  .filter(line => line.is_prepared)
                  .map(line => line.id),
              ),
            );

            return;
          }

          const verifiedOrders =
            combinedVerificationOrderIds
              .map(orderId =>
                orderId === updatedOrder.id
                  ? updatedOrder
                  : pendingOrders.find(
                      order => order.id === orderId,
                    ) ?? null,
              )
              .filter(
                (order): order is KitchenOrder =>
                  order !== null,
              );

          if (
            verifiedOrders.length !==
            combinedVerificationOrderIds.length
          ) {
            throw new Error(
              'No se pudieron recuperar todos los pedidos verificados.',
            );
          }

          const total = verifiedOrders.reduce(
            (sum, order) =>
              sum +
              (financialByOrderId[order.id]?.balanceDue ?? 0),
            0,
          );

          setVerificationOrder(null);
          setVerificationCheckedIds(new Set());
          setCombinedVerificationOrderIds([]);
          setCombinedVerificationIndex(null);
          setCombinedPaymentOrders(verifiedOrders);
          setPaymentAmountDue(total);
          setPaymentIntent('final');

          return;
        }

        setVerificationOrder(null);
        setVerificationCheckedIds(new Set());

        if (
          verificationAction ===
          'ready_for_delivery'
        ) {
          await markOrderReady(
            updatedOrder.id,
          );

          updateOrderInPendingList(
            updatedOrder.id,
            'ready',
          );

          if (
            updatedOrder.fulfillmentType ===
              'delivery'
          ) {
            await handlePrintDeliveryDispatchTicket(
              updatedOrder,
            );
          }

          return;
        }

        await handleOpenPayment(
          updatedOrder,
          'final',
        );
      } catch (error) {
        Alert.alert(
          'No se pudo verificar el pedido',
          error instanceof Error
            ? error.message
            : 'No se pudo guardar la verificación de productos.',
        );
      } finally {
        setIsSavingVerification(false);
      }
    };

  const handleResolveCredit = (
    order: KitchenOrder,
    state: OrderPaymentState,
  ): void => {
    const execute = async (
      method: PaymentMethod,
    ): Promise<void> => {
      try {
        const next =
          await refundOrderOverpayment({
            orderId: order.id,
            paymentMethod: method,
            amount: state.creditDue,
          });

        updateFinancialState(next);

        Alert.alert(
          'Diferencia devuelta',
          `Se registró una devolución de ${formatCurrency(
            state.creditDue,
          )}.`,
        );
      } catch (error) {
        Alert.alert(
          'No se pudo registrar',
          error instanceof Error
            ? error.message
            : 'No se pudo registrar la devolución de diferencia.',
        );
      }
    };

    Alert.alert(
      'Resolver saldo a favor',
      `Devuelve ${formatCurrency(
        state.creditDue,
      )} al cliente y selecciona cómo salió el dinero.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Efectivo', onPress: () => void execute('cash') },
        { text: 'Tarjeta', onPress: () => void execute('card') },
        { text: 'Transferencia', onPress: () => void execute('transfer') },
      ],
    );
  };

  const handleClosePayment =
    (): void => {
      if (
        isProcessingPayment
      ) {
        return;
      }

      setPaymentOrder(
        null,
      );
      setCombinedPaymentOrders([]);

      setPaymentIntent(
        'final',
      );
      setPaymentAmountDue(0);
    };

  const handleConfirmPayment =
    async (
      paymentMethod:
        PaymentMethod,

      amountReceived:
        number | null,

      paymentReference:
        string | null,
    ): Promise<void> => {
      if (
        (!paymentOrder && combinedPaymentOrders.length < 2) ||
        isProcessingPayment
      ) {
        return;
      }

      if (combinedPaymentOrders.length >= 2) {
        try {
          setIsProcessingPayment(true);

          const states =
            await registerCombinedOrderPayment({
              orderIds: combinedPaymentOrders.map(order => order.id),
              paymentMethod,
              totalAmount: paymentAmountDue,
              amountReceived,
              paymentReference,
              currencyCode,
            });

          states.forEach(updateFinancialState);

          let printFailures = 0;

          for (let index = 0; index < combinedPaymentOrders.length; index += 1) {
            const order = combinedPaymentOrders[index];
            const orderState = states.find(state => state.orderId === order.id);
            const paidAmount = orderState?.orderTotal ?? Number(order.total);

            try {
              await printOrderTicket({
                order,
                paymentMethod,
                amountReceived:
                  paymentMethod === 'cash'
                    ? paidAmount
                    : null,
                paymentAmount: paidAmount,
                promoCoupon: null,
                currencyCode,
              });
            } catch (error) {
              printFailures += 1;
              console.error(
                'Cobro combinado registrado, pero falló la impresión de un ticket:',
                order.id,
                error,
              );
            }
          }

          const ordersToDeliver = [...combinedPaymentOrders];

          setPaymentOrder(null);
          setCombinedPaymentOrders([]);
          setPaymentAmountDue(0);
          setPaymentIntent('final');
          setCombinePaymentMode(false);
          setSelectedCombinedOrderIds(new Set());

          for (const order of ordersToDeliver) {
            await handleDeliverPaidOrder(order);
          }

          Alert.alert(
            'Cobro combinado registrado',
            printFailures > 0
              ? `Se cobraron ${ordersToDeliver.length} pedidos correctamente. ${printFailures} ticket(s) no pudieron imprimirse.`
              : `Se cobraron y cerraron ${ordersToDeliver.length} pedidos correctamente.`,
          );
        } catch (error) {
          console.error(
            'Error al registrar el cobro combinado:',
            error,
          );

          Alert.alert(
            'Error al cobrar pedidos',
            error instanceof Error
              ? error.message
              : 'No se pudo registrar el cobro combinado.',
          );
        } finally {
          setIsProcessingPayment(false);
        }

        return;
      }

      if (!paymentOrder) {
        return;
      }

      const orderToPay =
        paymentOrder;

      try {
        setIsProcessingPayment(
          true,
        );

        let nextFinancialState:
          OrderPaymentState | null =
          null;

        try {
          nextFinancialState =
            await registerOrderPayment(
            {
              orderId:
                orderToPay.id,

              paymentMethod,

              totalAmount:
                paymentAmountDue,

              amountReceived,

              paymentReference,

              paymentTiming:
                paymentIntent ===
                'advance'
                  ? 'advance'
                  : 'final',

              currencyCode,
            },
          );

          updateFinancialState(
            nextFinancialState,
          );
        } catch (error) {
          console.error(
            'Error al registrar el pago:',
            error,
          );

          Alert.alert(
            'Error al cobrar',
            error instanceof Error
              ? error.message
              : 'No se pudo registrar el pago.',
          );

          return;
        }

        let promoCoupon:
          PromoCoupon | null =
          null;

        try {
          promoCoupon =
            await getOrCreateOrderPromoCoupon(
              orderToPay.id,
            );

          if (promoCoupon) {
            console.log(
              'Cupón promocional:',
              promoCoupon,
            );
          }
        } catch (error) {
          console.error(
            'Pago registrado, pero no se pudo generar la promoción:',
            error,
          );
        }

        let ticketPrinted =
          true;

        try {
          await printOrderTicket({
            order:
              orderToPay,

            paymentMethod,

            amountReceived,

            paymentAmount:
              paymentAmountDue,

            promoCoupon,

            currencyCode,
          });
        } catch (error) {
          ticketPrinted =
            false;

          console.error(
            'Pago registrado, pero falló la impresión del ticket:',
            error,
          );

          Alert.alert(
            'Pago registrado',
            'El cobro se guardó correctamente, pero no se pudo imprimir el ticket.\n\nPuedes continuar con la entrega.',
          );
        }

        setPaymentOrder(
          null,
        );

        if (
          paymentIntent ===
          'final'
        ) {
          setPaymentIntent(
            'final',
          );

          await handleDeliverPaidOrder(
            orderToPay,
          );

          return;
        }

        setPaymentIntent(
          'final',
        );

        Alert.alert(
          'Pago anticipado registrado',
          ticketPrinted
            ? `El abono se guardó. Saldo pendiente: ${formatCurrency(nextFinancialState?.balanceDue ?? 0)}. La orden seguirá visible en cocina.`
            : `El abono se guardó. Saldo pendiente: ${formatCurrency(nextFinancialState?.balanceDue ?? 0)}. La orden seguirá visible en cocina.`,
        );
      } finally {
        setIsProcessingPayment(
          false,
        );
      }
    };

  const updateOrderInPendingList =
    (
      orderId: string,
      status: KitchenOrder['status'],
    ): void => {
      setPendingOrders(
        (
          currentOrders,
        ) =>
          currentOrders.map(
            (
              order,
            ) =>
              order.id ===
                orderId
                ? {
                  ...order,
                  status,
                }
                : order,
          ),
      );
    };

  const handlePrintDeliveryDispatchTicket =
    async (
      order: KitchenOrder,
      showSuccess = false,
    ): Promise<boolean> => {
      if (
        order.fulfillmentType !==
          'delivery' ||
        !order.deliveryDetails
      ) {
        return false;
      }

      try {
        await printDeliveryDispatchTicket({
          order,
        });

        if (showSuccess) {
          Alert.alert(
            'Ticket impreso',
            'El identificador de reparto se imprimió correctamente.',
          );
        }

        return true;
      } catch (error) {
        console.error(
          'Error imprimiendo ticket de reparto:',
          error,
        );

        Alert.alert(
          'Pedido listo · impresión pendiente',
          error instanceof Error
            ? `El pedido quedó listo para reparto, pero no se pudo imprimir el identificador.\n\n${error.message}\n\nPuedes usar “Reimprimir reparto” desde esta orden.`
            : 'El pedido quedó listo para reparto, pero no se pudo imprimir el identificador. Puedes reimprimirlo desde esta orden.',
        );

        return false;
      }
    };

  const handleAdvanceOrderStatus =
    async (
      order: KitchenOrder,
    ): Promise<void> => {
      try {
        if (
          order.status ===
          'pending'
        ) {
          await startPreparingOrder(
            order.id,
          );

          updateOrderInPendingList(
            order.id,
            'preparing',
          );

          return;
        }

        if (
          order.status ===
          'preparing'
        ) {
          if (
            order.fulfillmentType ===
            'delivery'
          ) {
            handleRequestReadyForDelivery(
              order,
            );
            return;
          }

          await markOrderReady(
            order.id,
          );

          updateOrderInPendingList(
            order.id,
            'ready',
          );

          return;
        }
      } catch (error) {
        console.error(
          'Error al actualizar el estado de la orden:',
          error,
        );

        Alert.alert(
          'Error',
          error instanceof Error
            ? error.message
            : 'No se pudo actualizar el estado del pedido.',
        );
      }
    };

  const getOrderStatusLabel =
    (
      order: KitchenOrder,
    ): string => {
      switch (
      order.status
      ) {
        case 'pending':
          return 'PEDIDO RECIBIDO';

        case 'preparing':
          return 'EN PREPARACIÓN';

        case 'ready':
          return order.fulfillmentType ===
            'delivery'
            ? 'LISTO PARA REPARTO'
            : 'LISTO PARA RECOGER';

        case 'on_the_way':
          return 'EN CAMINO';

        case 'delivered':
          return 'ENTREGADO';

        case 'cancelled':
          return 'CANCELADO';

        default:
          return String(
            order.status,
          ).toUpperCase();
      }
    };

  const getPrimaryActionLabel =
    (
      order: KitchenOrder,
    ): string => {
      if (
        order.status ===
        'pending'
      ) {
        return 'Iniciar preparación';
      }

      if (
        order.status ===
        'preparing'
      ) {
        return order.fulfillmentType ===
          'delivery'
          ? 'Listo para reparto'
          : 'Listo para recoger';
      }

      const state =
        financialByOrderId[
          order.id
        ];

      if (state?.creditDue > 0) {
        return 'Resolver saldo a favor';
      }

      if (state && state.balanceDue <= 0) {
        return 'Verificar / Entregar';
      }

      return 'Verificar / Cobrar';
    };

  const handleCancelOrderPrompt =
    (
      orderId: string,
    ): void => {
      const shortId =
        getOrderTrackingCode(
          orderId,
        );

      Alert.alert(
        '🚨 Cancelar pedido',
        `¿Seguro que deseas cancelar la orden #${shortId}?`,
        [
          {
            text:
              'No',

            style:
              'cancel',
          },
          {
            text:
              'Sí, cancelar',

            style:
              'destructive',

            onPress:
              () => {
                void executeCancelOrder(
                  orderId,
                );
              },
          },
        ],
      );
    };

  const executeCancelOrder =
    async (
      orderId: string,
    ): Promise<void> => {
      try {
        await cancelOrder(
          orderId,
        );

        removeOrderFromPendingList(
          orderId,
        );

        if (
          editingOrderId ===
          orderId
        ) {
          clearEditingOrder();
        }
      } catch (error) {
        console.error(
          'Error al cancelar la orden:',
          error,
        );

        Alert.alert(
          '❌ Error',
          error instanceof Error
            ? error.message
            : 'No se pudo cancelar el pedido.',
        );
      }
    };

  const handleEditOrder = (
    order: KitchenOrder,
  ): void => {
    const groupedItems:
      Record<
        string,
        CartItem
      > = {};

    order.order_items.forEach(
      (
        line,
      ) => {
        const cleanNotes =
          (
            line.notes ??
            ''
          ).trim();

        const modifiers =
          line.modifiers ??
          [];

        const components =
          line.components ??
          [];

        const modifierIdentifier =
          modifiers
            .map(
              (
                modifier,
              ) =>
                modifier.id,
            )
            .sort()
            .join(
              ',',
            );

        const personalizationIdentifier =
          (line.productChecks ?? [])
            .map(check =>
              `${check.optionId}:${check.isSelected ? '1' : '0'}`,
            )
            .sort()
            .join(',');

        const componentIdentifier =
          components
            .map(
              (
                component,
              ) => {
                const componentModifiers =
                  component.modifiers ??
                  [];

                return [
                  component.component_type,

                  component.product_id,

                  (
                    component.notes ??
                    ''
                  ).trim(),

                  componentModifiers
                    .map(
                      (
                        modifier,
                      ) =>
                        modifier.id,
                    )
                    .sort()
                    .join(
                      ',',
                    ),
                ].join(
                  ':',
                );
              },
            )
            .sort()
            .join(
              '|',
            );

        const product =
          createProductFromOrderItem(
            line,
          );

        const isDeliveryItem =
          isDeliveryProduct(
            product,
          );

        const uniqueItemId =
          isDeliveryItem
            ? `${product.id}-delivery`
            : [
              line.product_id,
              cleanNotes,
              modifierIdentifier,
              personalizationIdentifier,
              componentIdentifier,
            ].join(
              '-',
            );

        const existingItem =
          groupedItems[
          uniqueItemId
          ];

        if (
          existingItem &&
          !isDeliveryItem
        ) {
          existingItem.quantity +=
            line.quantity;

          return;
        }

        groupedItems[
          uniqueItemId
        ] = {
          id:
            uniqueItemId,

          product,

          quantity:
            isDeliveryItem
              ? 1
              : line.quantity,

          notes:
            cleanNotes,

          selectedModifiers:
            modifiers.map(
              (
                modifier,
              ) => ({
                ...modifier,
              }),
            ),

          selectedProductChecks:
            (line.productChecks ?? []).map(
              check => ({
                ...check,
              }),
            ),

          comboComponents:
            components.length >
              0
              ? components.map(
                (
                  component,
                ) => ({
                  slotId:
                    component
                      .slot_id ??
                    component.id,

                  type:
                    component.component_type,

                  label:
                    component.label,

                  product:
                    createProductFromComponent(
                      component,
                    ),

                  quantity:
                    component.quantity,

                  notes:
                    (
                      component.notes ??
                      ''
                    ).trim(),

                  selectedModifiers:
                    (
                      component.modifiers ??
                      []
                    ).map(
                      (
                        modifier,
                      ) => ({
                        ...modifier,
                      }),
                    ),

                  cookingMethod:
                    component.cooking_method ??
                    null,
                }),
              )
              : undefined,

          deliveryDetails:
            isDeliveryItem &&
              order.deliveryDetails
              ? {
                customerName:
                  order
                    .deliveryDetails
                    .customerName,

                phone:
                  order
                    .deliveryDetails
                    .phone,

                street:
                  order
                    .deliveryDetails
                    .street,

                exteriorNumber:
                  order
                    .deliveryDetails
                    .exteriorNumber,

                interiorNumber:
                  order
                    .deliveryDetails
                    .interiorNumber ??
                  '',

                neighborhood:
                  order
                    .deliveryDetails
                    .neighborhood,

                postalCode:
                  order
                    .deliveryDetails
                    .postalCode ??
                  '',

                deliveryReferences:
                  order
                    .deliveryDetails
                    .deliveryReferences ??
                  '',

                latitude:
                  order
                    .deliveryDetails
                    .latitude,

                longitude:
                  order
                    .deliveryDetails
                    .longitude,
              }
              : undefined,
        };
      },
    );

    setCart(
      Object.values(
        groupedItems,
      ),
    );

    setEditingOrderId(
      order.id,
    );

    setActiveTab(
      'pos',
    );
  };

  const removeOrderFromPendingList =
    (
      orderId: string,
    ): void => {
      setPendingOrders(
        (
          currentOrders,
        ) =>
          currentOrders.filter(
            (
              order,
            ) =>
              order.id !==
              orderId,
          ),
      );
    };

  const clearEditingOrder =
    (): void => {
      setCart(
        [],
      );

      setEditingOrderId(
        null,
      );
    };

  const handleOpenProductInfo = (
    name: string,
    description:
      string | null | undefined,
  ): void => {
    setProductInfo({
      name:
        name.trim() ||
        'Producto',
      description:
        description
          ?.trim() ||
        null,
    });
  };

  const handleCloseProductInfo =
    (): void => {
      setProductInfo(
        null,
      );
    };

  const renderComboComponent = (
    component:
      KitchenOrderItemComponent,
  ) => {
    const modifiers =
      component.modifiers ??
      [];

    return (
      <View
        key={
          component.id
        }
        style={{
          marginTop:
            5,

          paddingLeft:
            14,
        }}
      >
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={`Ver descripción de ${
            component.products
              ?.name ??
            component.label
          }`}
          onPress={() =>
            handleOpenProductInfo(
              component.products
                ?.name ??
                component.label,
              component.products
                ?.description,
            )
          }
          activeOpacity={
            0.65
          }
          style={{
            alignSelf:
              'flex-start',
          }}
        >
          <Text
            style={{
              color:
                '#FFFFFF',

              fontSize: zoomFont(13),

              fontWeight:
                '600',

              textDecorationLine:
                'underline',

              textDecorationStyle:
                'dotted',
            }}
          >
            ↳{' '}
            {component.quantity}
            x{' '}
            {component.products
              ?.name ??
              component.label}
          </Text>
        </TouchableOpacity>

        {component.cooking_method ? (
          <Text
            style={{
              color:
                component.cooking_method === 'air_fryer'
                  ? businessTheme.primary
                  : '#BBBBBB',
              fontSize: zoomFont(12),
              fontWeight: '700',
              paddingLeft: 12,
              marginTop: 3,
            }}
          >
            {component.cooking_method === 'air_fryer'
              ? '♨ Freidora de aire'
              : '🔥 Aceite'}
          </Text>
        ) : null}

        {modifiers.map(
          (
            modifier,
          ) => (
            <Text
              key={`${component.id}-${modifier.id}`}
              style={{
                color:
                  businessTheme.primary,

                fontSize: zoomFont(12),

                fontWeight:
                  '600',

                paddingLeft:
                  12,

                marginTop:
                  2,
              }}
            >
              •{' '}
              {modifier.name}

              {getModifierGroupLabel(
                modifier,
              )
                ? ` (${getModifierGroupLabel(
                  modifier,
                )})`
                : ''}
            </Text>
          ),
        )}

        {component.notes ? (
          <Text
            style={{
              ...styles.notesText,
              fontSize: zoomFont(13),

              paddingLeft:
                12,
            }}
          >
            ⚠️{' '}
            {component.notes}
          </Text>
        ) : null}
      </View>
    );
  };

  const renderOrderItem = (
    line:
      KitchenOrderItem,
  ) => {
    const modifiers =
      line.modifiers ??
      [];

    const components =
      line.components ??
      [];

    const personalizationChanges =
      (line.productChecks ?? []).filter(
        check =>
          check.isSelected !==
          (check.defaultSelected ?? true),
      );

    return (
      <View
        key={
          line.id
        }
        style={
          styles.itemRow
        }
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`Ver descripción de ${
              line.products
                ?.name ??
              'Producto'
            }`}
            onPress={() =>
              handleOpenProductInfo(
                line.products
                  ?.name ??
                  'Producto',
                line.products
                  ?.description,
              )
            }
            activeOpacity={
              0.65
            }
            style={{
              flex: 1,
            }}
          >
            <Text
              style={[
                styles.itemText,
                {
                  fontSize: zoomFont(15),
                  textDecorationLine:
                    'underline',

                  textDecorationStyle:
                    'dotted',
                },
              ]}
            >
              {line.quantity}
              x{' '}
              {line.products
                ?.name ??
                'Producto'}
              {line.reward_source
                ? ' · PREMIO $0'
                : ''}
            </Text>
          </TouchableOpacity>
        </View>

        {line.cooking_method ? (
          <Text
            style={{
              color:
                line.cooking_method === 'air_fryer'
                  ? businessTheme.primary
                  : '#BBBBBB',
              fontSize: zoomFont(12),
              fontWeight: '800',
              marginTop: 4,
              paddingLeft: 44,
            }}
          >
            {line.cooking_method === 'air_fryer'
              ? '♨ Freidora de aire'
              : '🔥 Aceite'}
          </Text>
        ) : null}

        {modifiers.length >
          0 && (
            <View
              style={{
                paddingLeft:
                  12,

                marginVertical:
                  4,
              }}
            >
              {modifiers.map(
                (
                  modifier,
                ) => (
                  <Text
                    key={
                      modifier.id
                    }
                    style={{
                      color:
                        businessTheme.primary,

                      fontSize: zoomFont(13),

                      fontWeight:
                        '600',
                    }}
                  >
                    •{' '}
                    {modifier.name}

                    {getModifierGroupLabel(
                      modifier,
                    )
                      ? ` (${getModifierGroupLabel(
                        modifier,
                      )})`
                      : ''}
                  </Text>
                ),
              )}
            </View>
          )}

        {personalizationChanges.length > 0 ? (
          <View
            style={{
              paddingLeft: 12,
              marginVertical: 4,
            }}
          >
            <Text
              style={{
                color: '#AFAFAF',
                fontSize: zoomFont(11),
                fontWeight: '800',
                marginBottom: 3,
              }}
            >
              PERSONALIZACIÓN
            </Text>

            {personalizationChanges.map(check => (
              <Text
                key={`${line.id}-personalization-${check.optionId}`}
                style={{
                  color: check.isSelected
                    ? '#A5D6A7'
                    : '#FF9B9B',
                  fontSize: zoomFont(13),
                  fontWeight: '700',
                }}
              >
                {check.isSelected ? '＋ AGREGAR' : '✕ SIN'} {check.optionName}
              </Text>
            ))}
          </View>
        ) : null}

        {components.length >
          0 && (
            <View
              style={{
                marginTop:
                  5,

                marginBottom:
                  4,
              }}
            >
              <Text
                style={{
                  color:
                    '#AFAFAF',

                  fontSize: zoomFont(12),

                  fontWeight:
                    '700',

                  paddingLeft:
                    12,

                  textTransform:
                    'uppercase',
                }}
              >
                Detalle del combo
              </Text>

              {components.map(
                renderComboComponent,
              )}
            </View>
          )}

        {line.notes ? (
          <Text
            style={[
              styles.notesText,
              { fontSize: zoomFont(13) },
            ]}
          >
            ⚠️{' '}
            {line.notes}
          </Text>
        ) : null}
      </View>
    );
  };

  const renderCustomerDetails = (
    order:
      KitchenOrder,
  ) => {
    if (
      order.orderSource !==
      'web' ||
      order.fulfillmentType ===
      'delivery'
    ) {
      return null;
    }

    if (
      !order.customerName &&
      !order.customerPhone
    ) {
      return null;
    }

    return (
      <View
        style={{
          marginBottom: 12,
          padding: 10,
          borderRadius: 8,
          backgroundColor:
            '#202020',
          borderWidth: 1,
          borderColor:
            businessTheme.primary,
        }}
      >
        <Text
          style={{
            color:
              businessTheme.primary,
            fontWeight:
              'bold',
            fontSize: zoomFont(13),
            marginBottom:
              6,
          }}
        >
          👤 DATOS DEL CLIENTE
        </Text>

        {order.customerName ? (
          <Text
            style={{
              color:
                '#FFF',
              fontSize: zoomFont(14),
              marginBottom:
                2,
            }}
          >
            👤{' '}
            {
              order.customerName
            }
          </Text>
        ) : null}

        {order.customerPhone ? (
          <Text
            style={{
              color:
                '#FFF',
              fontSize: zoomFont(14),
            }}
          >
            📞{' '}
            {
              order.customerPhone
            }
          </Text>
        ) : null}
      </View>
    );
  };

  const renderDeliveryDetails =
    (
      order:
        KitchenOrder,
    ) => {
      const delivery =
        order.deliveryDetails;

      if (!delivery) {
        return null;
      }

      return (
        <View
          style={{
            marginBottom:
              14,

            padding:
              12,

            borderRadius:
              8,

            backgroundColor:
              '#202020',

            borderWidth:
              1,

            borderColor:
              '#4CAF50',
          }}
        >
          <Text
            style={{
              color:
                '#4CAF50',

              fontWeight:
                'bold',

              fontSize: zoomFont(16),

              marginBottom:
                8,
            }}
          >
            🏠 PEDIDO A
            DOMICILIO
          </Text>

          <Text
            style={{
              color:
                '#FFF',

              marginBottom:
                2,
            }}
          >
            👤{' '}
            {
              delivery.customerName
            }
          </Text>

          <Text
            style={{
              color:
                '#FFF',
              fontSize: zoomFont(14),

              marginBottom:
                8,
            }}
          >
            📞{' '}
            {delivery.phone}
          </Text>

          <Text
            style={{
              color:
                '#FFF',
              fontSize: zoomFont(14),
            }}
          >
            📍{' '}
            {delivery.street}{' '}
            #
            {
              delivery.exteriorNumber
            }

            {delivery.interiorNumber
              ? ` Int. ${delivery.interiorNumber}`
              : ''}
          </Text>

          <Text
            style={{
              color:
                '#FFF',
              fontSize: zoomFont(14),

              marginBottom:
                8,
            }}
          >
            {
              delivery.neighborhood
            }

            {delivery.postalCode
              ? ` C.P. ${delivery.postalCode}`
              : ''}
          </Text>

          {delivery.deliveryReferences ? (
            <Text
              style={{
                color:
                  '#FFD54F',
                fontSize: zoomFont(14),
              }}
            >
              🚩{' '}
              {
                delivery.deliveryReferences
              }
            </Text>
          ) : null}
        </View>
      );
    };

  const renderDriverDetails =
    (
      order:
        KitchenOrder,
    ) => {
      if (
        order.fulfillmentType !==
        'delivery' ||
        order.status !==
        'on_the_way' ||
        !order.driverName
      ) {
        return null;
      }

      return (
        <View
          style={{
            alignSelf:
              'flex-start',

            backgroundColor:
              '#182C20',

            borderWidth:
              1,

            borderColor:
              '#4CAF50',

            borderRadius:
              8,

            paddingHorizontal:
              10,

            paddingVertical:
              7,

            marginTop:
              4,

            marginBottom:
              8,
          }}
        >
          <Text
            style={{
              color:
                '#81C784',

              fontSize: zoomFont(11),

              fontWeight:
                '800',
            }}
          >
            🛵 REPARTIDOR
          </Text>

          <Text
            style={{
              color:
                '#FFFFFF',

              fontSize: zoomFont(13),

              fontWeight:
                '700',

              marginTop:
                2,
            }}
          >
            {order.driverName}
          </Text>
        </View>
      );
    };

  const renderOrder = ({
    item,
  }: {
    item: KitchenOrder;
  }) => (
    <View
      style={[
        styles.orderCard,
        {
          minWidth: 0,
        },
        combinePaymentMode && selectedCombinedOrderIds.has(item.id)
          ? {
              borderWidth: 2,
              borderColor: businessTheme.primary,
            }
          : null,
      ]}
    >
      {combinePaymentMode ? (
        <TouchableOpacity
          onPress={() => handleToggleCombinedOrder(item)}
          disabled={!isOrderEligibleForCombinedPayment(item)}
          style={{
            minHeight: 42,
            borderRadius: 12,
            marginBottom: 10,
            borderWidth: 1,
            borderColor: selectedCombinedOrderIds.has(item.id)
              ? businessTheme.primary
              : '#555555',
            backgroundColor: selectedCombinedOrderIds.has(item.id)
              ? withAlpha(businessTheme.primary, 0.16)
              : '#242424',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            opacity: isOrderEligibleForCombinedPayment(item) ? 1 : 0.4,
          }}
        >
          <Text
            style={{
              color: selectedCombinedOrderIds.has(item.id)
                ? businessTheme.primary
                : '#D0D0D0',
              fontSize: zoomFont(13),
              fontWeight: '900',
            }}
          >
            {selectedCombinedOrderIds.has(item.id) ? '✓ SELECCIONADO' : '○ SELECCIONAR PARA COBRO'}
          </Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.cardHeader}>
        <Text style={[styles.orderId, { fontSize: zoomFont(18) }]}>
          Pedido #
          {getOrderTrackingCode(
            item.id,
          )}
        </Text>

        <Text style={[styles.orderTotal, { fontSize: zoomFont(16) }]}>
          {formatCurrency(
            Number(
              item.total,
            ),
          )}
          {financialByOrderId[item.id]?.status === 'paid' ? (
            <Text style={[styles.orderPaidText, { fontSize: zoomFont(13) }]}>
              {' '}(Pagado)
            </Text>
          ) : financialByOrderId[item.id]?.status === 'partial' ? (
            <Text style={{ color: '#FFB74D', fontSize: zoomFont(12), fontWeight: '800' }}>
              {' '}(Saldo {formatCurrency(financialByOrderId[item.id].balanceDue)})
            </Text>
          ) : financialByOrderId[item.id]?.status === 'credit' ? (
            <Text style={{ color: '#EF9A9A', fontSize: zoomFont(12), fontWeight: '800' }}>
              {' '}(A favor {formatCurrency(financialByOrderId[item.id].creditDue)})
            </Text>
          ) : null}
        </Text>
      </View>

      <View
        style={{
          alignSelf: 'flex-start',

          backgroundColor:
            item.orderSource ===
              'web'
              ? withAlpha(businessTheme.primary, 0.12)
              : '#262626',

          borderWidth: 1,

          borderColor:
            item.orderSource ===
              'web'
              ? businessTheme.primary
              : '#454545',

          borderRadius: 999,

          paddingHorizontal: 10,
          paddingVertical: 5,

          marginTop: 8,
          marginBottom: 4,
        }}
      >
        <Text
          style={{
            color:
              item.orderSource ===
                'web'
                ? businessTheme.primary
                : '#D0D0D0',

            fontSize: zoomFont(12),
            fontWeight: '800',
          }}
        >
          {item.orderSource ===
            'web'
            ? '🌐 WEB'
            : '🧾 POS'}
          {' · '}
          {item.fulfillmentType ===
            'delivery'
            ? 'DOMICILIO'
            : 'RECOGER'}
        </Text>
      </View>

      {item.orderSource === 'web' && item.requestedPaymentMethod ? (
        <View
          style={{
            alignSelf: 'flex-start',
            backgroundColor: item.requestedPaymentMethod === 'transfer' ? '#182C20' : '#202020',
            borderWidth: 1,
            borderColor: item.requestedPaymentMethod === 'transfer' ? '#4CAF50' : '#666',
            borderRadius: 999,
            paddingHorizontal: 10,
            paddingVertical: 5,
            marginTop: 4,
            marginBottom: 2,
          }}
        >
          <Text style={{ color: item.requestedPaymentMethod === 'transfer' ? '#81C784' : '#D0D0D0', fontSize: zoomFont(11), fontWeight: '900' }}>
            PAGO SOLICITADO · {item.requestedPaymentMethod === 'transfer' ? 'TRANSFERENCIA' : 'AL RECIBIR'}
          </Text>
        </View>
      ) : null}

      <View
        style={{
          alignSelf: 'flex-start',
          backgroundColor: '#202020',
          borderWidth: 1,
          borderColor: '#666',
          borderRadius: 999,
          paddingHorizontal: 10,
          paddingVertical: 5,
          marginTop: 4,
          marginBottom: 6,
        }}
      >
        <Text
          style={{
            color: '#FFFFFF',
            fontSize: zoomFont(12),
            fontWeight: '800',
          }}
        >
          ESTADO ·{' '}
          {getOrderStatusLabel(
            item,
          )}
        </Text>
      </View>

      {renderDriverDetails(
        item,
      )}

      <Text style={[styles.timeText, { fontSize: zoomFont(13) }]}>
        Ingresó:{' '}
        {new Date(
          item.created_at,
        ).toLocaleTimeString(
          [],
          {
            hour: '2-digit',
            minute: '2-digit',
          },
        )}
      </Text>

      <ScrollView
        style={{
          flex: 1,
          minHeight: 0,
          flexShrink: 1,
        }}
        contentContainerStyle={{
          paddingBottom: 12,
          flexGrow: 0,
        }}
        showsVerticalScrollIndicator
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
      >
        {renderCustomerDetails(
          item,
        )}

        {renderDeliveryDetails(
          item,
        )}

        <View
          style={
            styles.itemsContainer
          }
        >
          {item.order_items.map(
            renderOrderItem,
          )}
        </View>
      </ScrollView>

      {financialByOrderId[item.id] ? (
        <View
          style={{
            marginTop: 8,
            padding: 11,
            borderRadius: 13,
            borderWidth: 1,
            borderColor: '#363636',
            backgroundColor: '#222222',
          }}
        >
          <Text style={{ color: '#D0D0D0', fontSize: zoomFont(12), fontWeight: '700' }}>
            Total {formatCurrency(financialByOrderId[item.id].orderTotal)} · Pagado {formatCurrency(financialByOrderId[item.id].paidTotal)}
          </Text>
          {financialByOrderId[item.id].balanceDue > 0 ? (
            <Text style={{ color: '#FFB74D', fontSize: zoomFont(13), fontWeight: '900', marginTop: 3 }}>
              Saldo pendiente {formatCurrency(financialByOrderId[item.id].balanceDue)}
            </Text>
          ) : null}
          {financialByOrderId[item.id].creditDue > 0 ? (
            <TouchableOpacity
              onPress={() =>
                handleResolveCredit(
                  item,
                  financialByOrderId[item.id],
                )
              }
            >
              <Text style={{ color: '#EF9A9A', fontSize: zoomFont(13), fontWeight: '900', marginTop: 3, textDecorationLine: 'underline' }}>
                Saldo a favor {formatCurrency(financialByOrderId[item.id].creditDue)} · Resolver
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}

      <View
        style={
          styles.actionBlock
        }
      >
        {(financialByOrderId[item.id]?.balanceDue ?? Number(item.total)) > 0 &&
        item.status !== 'ready' &&
        item.status !== 'on_the_way' ? (
          <TouchableOpacity
            style={
              styles.advancePaymentLink
            }
            onPress={() => {
              void handleOpenPayment(
                item,
                'advance',
              );
            }}
          >
            <Text
              style={[styles.advancePaymentLinkText, { fontSize: zoomFont(13) }]}
            >
              ¿Pago anticipado?
            </Text>
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity
          style={[
            styles.deliverButton,
            styles.primaryStatusButton,

          ]}

          onPress={() => {
            if (
              item.status ===
              'ready' ||
              item.status ===
              'on_the_way'
            ) {
              handleRequestFinalization(
                item,
              );

              return;
            }

            void handleAdvanceOrderStatus(
              item,
            );
          }}
        >
          <Text
            style={[styles.deliverButtonText, { fontSize: zoomFont(14) }]}
          >
            {getPrimaryActionLabel(
              item,
            )}
          </Text>
        </TouchableOpacity>

        <View
          style={
            styles.secondaryActionsRow
          }
        >
          <TouchableOpacity
            style={
              styles.editOrderButton
            }
            onPress={() =>
              handleEditOrder(
                item,
              )
            }
          >
            <Text
              style={[styles.editOrderButtonText, { fontSize: zoomFont(13) }]}
            >
              Editar
            </Text>
          </TouchableOpacity>

          {item.fulfillmentType ===
            'delivery' &&
          (
            item.status ===
              'ready' ||
            item.status ===
              'on_the_way'
          ) ? (
            <TouchableOpacity
              style={
                styles.editOrderButton
              }
              onPress={() => {
                void handlePrintDeliveryDispatchTicket(
                  item,
                  true,
                );
              }}
            >
              <Text
                style={[styles.editOrderButtonText, { fontSize: zoomFont(13) }]}
              >
                Reimprimir reparto
              </Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            style={
              styles.cancelOrderButton
            }
            onPress={() =>
              handleCancelOrderPrompt(
                item.id,
              )
            }
          >
            <Text
              style={[styles.cancelOrderButtonText, { fontSize: zoomFont(13) }]}
            >
              Cancelar pedido
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (
    pendingOrders.length ===
    0
  ) {
    return (
      <View
        style={
          styles.emptyKitchen
        }
      >
        <Text
          style={
            styles.emptyKitchenText
          }
        >
          ✓ Cocina al día
          No hay órdenes pendientes.
        </Text>
      </View>
    );
  }

  return (
    <View
      style={
        styles.kitchenContainer
      }
    >
      <View
        style={{
          marginTop: 10,
          marginHorizontal: 4,
          paddingHorizontal: 14,
          paddingTop: 13,
          paddingBottom: combinePaymentMode ? 10 : 12,
          gap: 10,
          borderWidth: 1,
          borderColor: '#2D2D2D',
          borderRadius: 18,
          backgroundColor: '#181818',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <View>
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: '900',
                letterSpacing: 0.2,
              }}
            >
              Vista de Cocina
            </Text>
            <Text
              style={{
                color: '#777777',
                fontSize: 10,
                fontWeight: '700',
                marginTop: 3,
              }}
            >
              Tamaño de órdenes y textos
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#3B3B3B',
              borderRadius: 13,
              overflow: 'hidden',
              backgroundColor: '#232323',
            }}
          >
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Reducir tamaño de Cocina"
              disabled={kitchenZoomIndex <= 0}
              onPress={() =>
                changeKitchenZoom(-1)
              }
              style={{
                minWidth: 46,
                minHeight: 42,
                alignItems: 'center',
                justifyContent: 'center',
                opacity:
                  kitchenZoomIndex <= 0
                    ? 0.35
                    : 1,
              }}
            >
              <Text
                style={{
                  color: '#FFFFFF',
                  fontSize: 17,
                  fontWeight: '900',
                }}
              >
                A−
              </Text>
            </TouchableOpacity>

            <View
              style={{
                minWidth: 68,
                minHeight: 42,
                paddingHorizontal: 8,
                alignItems: 'center',
                justifyContent: 'center',
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderColor: '#555555',
                backgroundColor:
                  withAlpha(
                    businessTheme.primary,
                    0.12,
                  ),
              }}
            >
              <Text
                style={{
                  color: businessTheme.primary,
                  fontSize: 13,
                  fontWeight: '900',
                }}
              >
                {Math.round(kitchenZoom * 100)}%
              </Text>
            </View>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Aumentar tamaño de Cocina"
              disabled={
                kitchenZoomIndex >=
                KITCHEN_ZOOM_LEVELS.length - 1
              }
              onPress={() =>
                changeKitchenZoom(1)
              }
              style={{
                minWidth: 46,
                minHeight: 42,
                alignItems: 'center',
                justifyContent: 'center',
                opacity:
                  kitchenZoomIndex >=
                  KITCHEN_ZOOM_LEVELS.length - 1
                    ? 0.35
                    : 1,
              }}
            >
              <Text
                style={{
                  color: '#FFFFFF',
                  fontSize: 17,
                  fontWeight: '900',
                }}
              >
                A+
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {!combinePaymentMode ? (
          <TouchableOpacity
            onPress={() => {
              setCombinePaymentMode(true);
              setSelectedCombinedOrderIds(new Set());
            }}
            style={{
              alignSelf: 'flex-start',
              minHeight: 42,
              paddingHorizontal: 15,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: businessTheme.primary,
              backgroundColor: withAlpha(businessTheme.primary, 0.08),
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                color: businessTheme.primary,
                fontSize: zoomFont(13),
                fontWeight: '900',
              }}
            >
              🔗 Combinar cobro
            </Text>
          </TouchableOpacity>
        ) : (
          <View
            style={{
              borderWidth: 1,
              borderColor: withAlpha(businessTheme.primary, 0.55),
              borderRadius: 15,
              backgroundColor: withAlpha(businessTheme.primary, 0.07),
              padding: 13,
              gap: 9,
            }}
          >
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: zoomFont(14),
                fontWeight: '900',
              }}
            >
              Combinar cobro · {selectedCombinedOrders.length} pedido(s)
            </Text>

            <Text
              style={{
                color: '#D0D0D0',
                fontSize: zoomFont(12),
                lineHeight: zoomFont(17),
              }}
            >
              Selecciona pedidos listos. Cada uno conservará su folio e historial, pero el cliente hará un solo pago.
            </Text>

            {selectedCombinedOrders.length > 0 ? (
              <Text
                style={{
                  color: businessTheme.primary,
                  fontSize: zoomFont(16),
                  fontWeight: '900',
                }}
              >
                Total conjunto: {formatCurrency(selectedCombinedTotal)}
              </Text>
            ) : null}

            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <TouchableOpacity
                disabled={selectedCombinedOrders.length < 2}
                onPress={handleOpenCombinedPayment}
                style={{
                  minHeight: 42,
                  paddingHorizontal: 16,
                  borderRadius: 9,
                  backgroundColor: businessTheme.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: selectedCombinedOrders.length < 2 ? 0.4 : 1,
                }}
              >
                <Text
                  style={{
                    color: businessTheme.onPrimary,
                    fontSize: zoomFont(13),
                    fontWeight: '900',
                  }}
                >
                  Cobrar seleccionados
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={resetCombinedPayment}
                style={{
                  minHeight: 42,
                  paddingHorizontal: 14,
                  borderRadius: 9,
                  borderWidth: 1,
                  borderColor: '#666666',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#D0D0D0',
                    fontSize: zoomFont(13),
                    fontWeight: '800',
                  }}
                >
                  Cancelar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <FlatList
        data={
          pendingOrders
        }
        keyExtractor={(
          item,
        ) =>
          item.id
        }
        horizontal
        contentContainerStyle={{
          paddingHorizontal:
            10,

          paddingVertical:
            14,
        }}
        renderItem={
          renderOrder
        }
      />

      <Modal
        visible={
          productInfo !==
          null
        }
        transparent
        animationType="fade"
        onRequestClose={
          handleCloseProductInfo
        }
      >
        <View
          style={{
            flex: 1,
            backgroundColor:
              'rgba(0,0,0,0.72)',
            alignItems:
              'center',
            justifyContent:
              'center',
            padding: 24,
          }}
        >
          <TouchableOpacity
            activeOpacity={
              1
            }
            onPress={
              handleCloseProductInfo
            }
            style={{
              position:
                'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
            }}
          />

          <View
            style={{
              width:
                '100%',
              maxWidth:
                520,
              maxHeight:
                '78%',
              backgroundColor:
                '#1E1E1E',
              borderRadius:
                18,
              borderWidth:
                1,
              borderColor:
                '#4A4A4A',
              overflow:
                'hidden',
            }}
          >
            <View
              style={{
                paddingHorizontal:
                  20,
                paddingTop:
                  20,
                paddingBottom:
                  16,
                borderBottomWidth:
                  1,
                borderBottomColor:
                  '#353535',
              }}
            >
              <Text
                style={{
                  color:
                    '#FFFFFF',
                  fontSize: zoomFont(22),
                  fontWeight:
                    '900',
                  paddingRight:
                    44,
                }}
              >
                {productInfo
                  ?.name ??
                  'Producto'}
              </Text>

              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Cerrar descripción"
                onPress={
                  handleCloseProductInfo
                }
                style={{
                  position:
                    'absolute',
                  top: 14,
                  right: 14,
                  width: 38,
                  height: 38,
                  borderRadius:
                    19,
                  backgroundColor:
                    '#2A2A2A',
                  alignItems:
                    'center',
                  justifyContent:
                    'center',
                }}
              >
                <Text
                  style={{
                    color:
                      '#FFFFFF',
                    fontSize: zoomFont(22),
                    fontWeight:
                      '700',
                  }}
                >
                  ×
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={{
                maxHeight:
                  420,
              }}
              contentContainerStyle={{
                padding:
                  20,
              }}
              showsVerticalScrollIndicator={
                false
              }
            >
              <Text
                style={{
                  color:
                    businessTheme.primary,
                  fontSize: zoomFont(12),
                  fontWeight:
                    '900',
                  letterSpacing:
                    0.7,
                  marginBottom:
                    8,
                }}
              >
                DESCRIPCIÓN / INGREDIENTES
              </Text>

              <Text
                selectable
                style={{
                  color:
                    productInfo
                      ?.description
                      ? '#F2F2F2'
                      : '#A5A5A5',
                  fontSize: zoomFont(16),
                  lineHeight: zoomFont(24),
                }}
              >
                {productInfo
                  ?.description ??
                  'Este producto todavía no tiene una descripción registrada.'}
              </Text>
            </ScrollView>

            <View
              style={{
                padding:
                  16,
                borderTopWidth:
                  1,
                borderTopColor:
                  '#353535',
              }}
            >
              <TouchableOpacity
                onPress={
                  handleCloseProductInfo
                }
                style={{
                  minHeight:
                    48,
                  borderRadius:
                    10,
                  backgroundColor:
                    businessTheme.primary,
                  alignItems:
                    'center',
                  justifyContent:
                    'center',
                  paddingHorizontal:
                    18,
                }}
              >
                <Text
                  style={{
                    color:
                      businessTheme.onPrimary,
                    fontSize: zoomFont(15),
                    fontWeight:
                      '900',
                  }}
                >
                  CERRAR
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={verificationOrder !== null}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!isSavingVerification) {
            setVerificationOrder(null);
            setVerificationCheckedIds(new Set());

            if (verificationAction === 'combined') {
              setCombinedVerificationOrderIds([]);
              setCombinedVerificationIndex(null);
            }
          }
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.76)',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <View
            style={{
              width: '100%',
              maxWidth: 560,
              maxHeight: '82%',
              borderRadius: 18,
              backgroundColor: '#1E1E1E',
              borderWidth: 1,
              borderColor: '#484848',
              overflow: 'hidden',
            }}
          >
            <View style={{ padding: 18, borderBottomWidth: 1, borderBottomColor: '#353535' }}>
              <Text style={{ color: '#FFF', fontSize: zoomFont(21), fontWeight: '900' }}>
                {verificationAction === 'ready_for_delivery'
                  ? 'Verificar antes de enviar a reparto'
                  : verificationAction === 'combined'
                    ? `Verificar ticket ${(combinedVerificationIndex ?? 0) + 1} de ${combinedVerificationOrderIds.length}`
                    : 'Verificar pedido'}
              </Text>
              <Text style={{ color: '#FFB74D', fontSize: zoomFont(13), fontWeight: '700', marginTop: 6, lineHeight: zoomFont(19) }}>
                {verificationAction === 'ready_for_delivery'
                  ? 'Asegúrate de que todos los productos estén listos antes de marcar el pedido listo para reparto.'
                  : verificationAction === 'combined'
                    ? `Pedido #${verificationOrder ? getOrderTrackingCode(verificationOrder.id) : ''}. Confirma todos sus productos para continuar con el siguiente ticket.`
                    : 'Asegúrate de que todos los productos estén listos antes de cobrar o entregar.'}
              </Text>
            </View>

            <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
              {verificationOrder?.order_items.map(line => {
                const checked = verificationCheckedIds.has(line.id);
                return (
                  <TouchableOpacity
                    key={line.id}
                    onPress={() => handleToggleVerificationItem(line.id)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      padding: 12,
                      borderRadius: 10,
                      borderWidth: 1,
                      borderColor: checked ? businessTheme.primary : '#505050',
                      backgroundColor: checked ? withAlpha(businessTheme.primary, 0.12) : '#242424',
                    }}
                  >
                    <View
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        borderWidth: 2,
                        borderColor: checked ? businessTheme.primary : '#707070',
                        backgroundColor: checked ? businessTheme.primary : '#1B1B1B',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {checked ? (
                        <Text style={{ color: businessTheme.onPrimary, fontSize: zoomFont(17), fontWeight: '900' }}>✓</Text>
                      ) : null}
                    </View>
                    <Text style={{ flex: 1, color: '#FFF', fontSize: zoomFont(15), fontWeight: '800' }}>
                      {line.quantity}x {line.products?.name ?? 'Producto'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={{ padding: 16, borderTopWidth: 1, borderTopColor: '#353535', gap: 10 }}>
              <TouchableOpacity
                disabled={
                  isSavingVerification ||
                  !verificationOrder?.order_items.every(line =>
                    verificationCheckedIds.has(line.id),
                  )
                }
                onPress={() => void handleConfirmVerification()}
                style={{
                  minHeight: 50,
                  borderRadius: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: businessTheme.primary,
                  opacity:
                    isSavingVerification ||
                    !verificationOrder?.order_items.every(line =>
                      verificationCheckedIds.has(line.id),
                    )
                      ? 0.4
                      : 1,
                }}
              >
                <Text style={{ color: businessTheme.onPrimary, fontSize: zoomFont(15), fontWeight: '900' }}>
                  {isSavingVerification
                    ? 'Guardando…'
                    : verificationAction === 'combined' &&
                        combinedVerificationIndex !== null &&
                        combinedVerificationIndex ===
                          combinedVerificationOrderIds.length - 1
                      ? 'Todos verificados · Ir al cobro'
                      : 'Todos listos · Continuar'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                disabled={isSavingVerification}
                onPress={() => {
                  setVerificationOrder(null);
                  setVerificationCheckedIds(new Set());

                  if (verificationAction === 'combined') {
                    setCombinedVerificationOrderIds([]);
                    setCombinedVerificationIndex(null);
                  }
                }}
                style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}
              >
                <Text style={{ color: '#BDBDBD', fontSize: zoomFont(14), fontWeight: '800' }}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <PaymentModal
        visible={
          paymentOrder !== null ||
          combinedPaymentOrders.length >= 2
        }
        title={
          combinedPaymentOrders.length >= 2
            ? `Cobrar ${combinedPaymentOrders.length} pedidos`
            : 'Cobrar pedido'
        }
        description={
          combinedPaymentOrders.length >= 2
            ? combinedPaymentOrders
                .map(order => {
                  const customer = order.customerName?.trim();
                  return `#${getOrderTrackingCode(order.id)}${customer ? ` · ${customer}` : ''}`;
                })
                .join('  •  ')
            : null
        }
        initialPaymentMethod={
          combinedPaymentOrders.length >= 2
            ? 'cash'
            : paymentOrder?.requestedPaymentMethod === 'transfer'
              ? 'transfer'
              : 'cash'
        }
        totalAmount={
          paymentOrder || combinedPaymentOrders.length >= 2
            ? paymentAmountDue
            : 0
        }
        isProcessing={
          isProcessingPayment
        }
        onClose={
          handleClosePayment
        }
        onConfirm={(
          paymentMethod,
          amountReceived,
          paymentReference,
        ) => {
          void handleConfirmPayment(
            paymentMethod,
            amountReceived,
            paymentReference,
          );
        }}
      />
    </View>
  );
}

function createProductFromOrderItem(
  line:
    KitchenOrderItem,
): Product {
  if (
    line.products
  ) {
    return {
      ...line.products,

      price:
        Number(
          line.price_at_purchase ??
          line.products
            .price,
        ),
    };
  }

  return {
    id:
      line.product_id,

    name:
      'Producto',

    price:
      Number(
        line.price_at_purchase,
      ),

    category_id:
      '',

    description:
      null,

    is_active:
      true,

    created_at:
      '',

    image_url:
      null,

    is_available:
      true,
  };
}

function createProductFromComponent(
  component:
    KitchenOrderItemComponent,
): Product {
  if (
    component.products
  ) {
    return {
      ...component.products,

      price:
        Number(
          component.products
            .price,
        ),
    };
  }

  return {
    id:
      component.product_id,

    name:
      component.label ||
      'Componente',

    price:
      0,

    category_id:
      '',

    description:
      null,

    is_active:
      true,

    created_at:
      '',

    image_url:
      null,

    is_available:
      true,
  };
}