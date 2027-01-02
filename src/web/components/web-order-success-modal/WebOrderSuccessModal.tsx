import { ScrollView } from 'react-native';
import { SupportNotice } from '../../../components/SupportNotice';
import React, { useEffect, useState } from 'react';

import {
  Modal,
  Pressable,
  Text,
  View,
} from 'react-native';

import styles, {
  setBrandPrimaryColor,
} from './WebOrderSuccessModal.styles';
import { useBusiness } from '../../../context/BusinessContext';
import { getOrderTrackingCode } from '../../../Utils/orderTracking';
import { BusinessTransferSettings, getPublicBusinessTransferSettings } from '../../../services/paymentAccountService';
import { openWhatsAppSupport } from '../../utils/whatsappSupport';

interface WebOrderSuccessModalProps {
  visible: boolean;
  alertFailed?: boolean;
  addressSaveFailed?: boolean;

  orderId:
  | string
  | null;

  paymentMethod: 'cash' | 'transfer' | null;

  onClose: () => void;

  onTrackOrder: () => void;
}

export default function WebOrderSuccessModal({
  visible,
  alertFailed,
  addressSaveFailed,
  orderId,
  paymentMethod,
  onClose,
  onTrackOrder,
}: WebOrderSuccessModalProps) {
  const {
    business,
    theme,
  } = useBusiness();

  setBrandPrimaryColor(
    theme.primary,
  );

  const [transferFailed, setTransferFailed] = useState(false);
  const [transferSettings, setTransferSettings] = useState<BusinessTransferSettings | null>(null);

  useEffect(() => {
    let active = true;
    setTransferFailed(false);
    setTransferSettings(null);
    if (visible && paymentMethod === 'transfer') {
      void getPublicBusinessTransferSettings().then(settings => {
        if (!active) return;
        setTransferSettings(settings);
        setTransferFailed(!settings?.enabled);
      }).catch(() => { if (active) setTransferFailed(true); });
    }
    return () => { active = false; };
  }, [visible, paymentMethod, orderId]);

  const businessName =
    business?.identity.businessName ??
    'Dorian POS';

  const shortId =
    orderId
      ? getOrderTrackingCode(
        orderId,
      )
      : '';

  const whatsapp =
    business?.socialLinks.whatsapp
      ?.trim() ??
    '';

  const handleWhatsAppSupport =
    (): void => {
      if (!shortId) {
        return;
      }

      openWhatsAppSupport(
        whatsapp,
        `Hola, tengo una duda sobre mi pedido ${shortId}.`,
      );
    };

  return (
    <Modal
      transparent
      visible={
        visible
      }
      animationType="fade"
      onRequestClose={
        onClose
      }
    >
      <View
        style={
          styles.backdrop
        }
      >
        <ScrollView style={{ width: '100%', maxWidth: 430, maxHeight: '100%', flexGrow: 0, borderRadius: 22 }}
          contentContainerStyle={styles.card}>
          <View
            style={
              styles.iconCircle
            }
          >
            <Text
              style={
                styles.icon
              }
            >
              ✓
            </Text>
          </View>

          <Text
            style={
              styles.title
            }
          >
            ¡Pedido recibido!
          </Text>

          <Text
            style={
              styles.message
            }
          >
            Tu pedido ya fue enviado a {businessName}.
          </Text>

          {!!shortId && (
            <View
              style={
                styles.orderBox
              }
            >
              <Text
                style={
                  styles.orderLabel
                }
              >
                Pedido
              </Text>

              <Text
                style={
                  styles.orderId
                }
              >
                #{shortId}
              </Text>
            </View>
          )}

          <Text
            style={
              styles.hint
            }
          >
            Guarda este número para consultar el estado de tu pedido.
          </Text>

          {alertFailed && <Text style={styles.hint}>No se pudo activar WhatsApp. Sigue tu pedido con este número.</Text>}
          {addressSaveFailed && <Text style={styles.hint}>Tu pedido está confirmado. No se guardó la dirección para futuras compras.</Text>}
          {transferFailed && <Text style={styles.hint}>No pudimos consultar los datos de transferencia. No repitas el pedido.</Text>}
          {(transferFailed || alertFailed || addressSaveFailed) && <SupportNotice topic={`mi pedido ${shortId}`} />}
          {paymentMethod === 'transfer' && transferSettings?.enabled ? (
            <View style={styles.transferBox}>
              <Text style={styles.transferTitle}>DATOS PARA TRANSFERENCIA</Text>
              <Text style={styles.transferText}>Banco: {transferSettings.bankName}</Text>
              <Text style={styles.transferText}>Titular: {transferSettings.accountHolder}</Text>
              <Text style={styles.transferClabe}>CLABE: {transferSettings.clabe}</Text>
              {transferSettings.accountNumber ? <Text style={styles.transferText}>Cuenta: {transferSettings.accountNumber}</Text> : null}
              {transferSettings.instructions ? <Text style={styles.transferHint}>{transferSettings.instructions}</Text> : null}
              <Text style={styles.transferHint}>Tu pedido queda pendiente de verificación hasta que el negocio confirme la transferencia.</Text>
            </View>
          ) : null}

          {!!shortId && (
            <Pressable
              onPress={
                onTrackOrder
              }
              style={({ pressed }) => [
                styles.button,
                pressed &&
                styles.buttonPressed,
              ]}
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                Ver estado de mi pedido
              </Text>
            </Pressable>
          )}

          {!!shortId && !!whatsapp && !transferFailed && !addressSaveFailed ? (
            <Pressable
              onPress={
                handleWhatsAppSupport
              }
              style={({ pressed }) => [
                styles.whatsappButton,
                pressed
                  ? styles.whatsappButtonPressed
                  : null,
              ]}
            >
              <Text
                style={
                  styles.whatsappButtonText
                }
              >
                Contactar por WhatsApp
              </Text>
            </Pressable>
          ) : null}

          <Pressable
            onPress={
              onClose
            }
            style={({ pressed }) => ({
              width: '100%',
              marginTop: 10,
              minHeight: 46,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: theme.primary,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: 16,
              opacity:
                pressed
                  ? 0.75
                  : 1,
            })}
          >
            <Text
              style={{
                color: theme.primary,
                fontWeight: '900',
                fontSize: 15,
              }}
            >
              Volver al menú
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  );
}