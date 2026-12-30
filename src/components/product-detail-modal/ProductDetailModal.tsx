import React from 'react';

import { Text } from '../../context/AppZoom';
import {
  Image,
  Modal,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  useBusiness,
} from '../../context/BusinessContext';

import {
  useCurrency,
} from '../../hooks/useCurrency';

import {
  Product,
} from '../../types';

interface ProductDetailModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
  onContinue: () => void;
  continueLabel?: string;
}

export function ProductDetailModal({
  visible,
  product,
  onClose,
  onContinue,
  continueLabel = 'Agregar / configurar',
}: ProductDetailModalProps) {
  const {
    business,
    theme,
  } = useBusiness();

  const {
    formatCurrency,
  } = useCurrency();

  const {
    width,
    height,
  } = useWindowDimensions();

  if (!product) {
    return null;
  }

  const isPhone =
    width < 640;

  const modalWidth =
    Math.min(
      isPhone
        ? width - 24
        : 760,
      760,
    );

  const maxHeight =
    Math.max(
      360,
      height - 48,
    );

  const placeholder =
    business?.identity.shortName
      ?.trim()
      .slice(0, 2)
      .toUpperCase() ||
    'DP';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          backgroundColor:
            'rgba(0,0,0,0.78)',
          alignItems:
            'center',
          justifyContent:
            'center',
          padding:
            12,
        }}
      >
        <View
          style={{
            width:
              modalWidth,
            maxHeight,
            overflow:
              'hidden',
            backgroundColor:
              '#181818',
            borderRadius:
              20,
            borderWidth:
              1,
            borderColor:
              '#303030',
          }}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom:
                18,
            }}
          >
            <View
              style={{
                width:
                  '100%',
                aspectRatio:
                  isPhone
                    ? 1.25
                    : 1.75,
                backgroundColor:
                  '#222222',
              }}
            >
              {product.image_url ? (
                <Image
                  source={{
                    uri:
                      product.image_url,
                  }}
                  style={{
                    width:
                      '100%',
                    height:
                      '100%',
                  }}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={{
                    flex: 1,
                    alignItems:
                      'center',
                    justifyContent:
                      'center',
                  }}
                >
                  <Text
                    style={{
                      color:
                        theme.primary,
                      fontSize:
                        44,
                      fontWeight:
                        '900',
                    }}
                  >
                    {placeholder}
                  </Text>
                </View>
              )}

              <TouchableOpacity
                onPress={onClose}
                style={{
                  position:
                    'absolute',
                  top:
                    12,
                  right:
                    12,
                  width:
                    38,
                  height:
                    38,
                  borderRadius:
                    19,
                  alignItems:
                    'center',
                  justifyContent:
                    'center',
                  backgroundColor:
                    'rgba(0,0,0,0.72)',
                  borderWidth:
                    1,
                  borderColor:
                    'rgba(255,255,255,0.16)',
                }}
              >
                <Text
                  style={{
                    color:
                      '#FFFFFF',
                    fontSize:
                      17,
                    fontWeight:
                      '900',
                  }}
                >
                  ✕
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                paddingHorizontal:
                  isPhone
                    ? 16
                    : 22,
                paddingTop:
                  18,
              }}
            >
              <View
                style={{
                  flexDirection:
                    'row',
                  alignItems:
                    'flex-start',
                  justifyContent:
                    'space-between',
                  gap:
                    16,
                }}
              >
                <Text
                  style={{
                    flex: 1,
                    color:
                      '#FFFFFF',
                    fontSize:
                      isPhone
                        ? 22
                        : 26,
                    lineHeight:
                      isPhone
                        ? 27
                        : 31,
                    fontWeight:
                      '900',
                  }}
                >
                  {product.name}
                </Text>

                <Text
                  style={{
                    color:
                      theme.primary,
                    fontSize:
                      isPhone
                        ? 21
                        : 24,
                    fontWeight:
                      '900',
                  }}
                >
                  {formatCurrency(
                    Number(
                      product.price,
                    ),
                  )}
                </Text>
              </View>

              {!!product.description?.trim() && (
                <Text
                  style={{
                    color:
                      '#C9C9C9',
                    fontSize:
                      14,
                    lineHeight:
                      21,
                    marginTop:
                      13,
                  }}
                >
                  {product.description.trim()}
                </Text>
              )}

              {!!product.menu_note?.trim() && (
                <View
                  style={{
                    marginTop:
                      16,
                    padding:
                      13,
                    borderRadius:
                      12,
                    borderWidth:
                      1,
                    borderColor:
                      theme.primary,
                    backgroundColor:
                      `${theme.primary}16`,
                  }}
                >
                  <Text
                    style={{
                      color:
                        theme.primary,
                      fontSize:
                        10,
                      fontWeight:
                        '900',
                      letterSpacing:
                        0.7,
                      textTransform:
                        'uppercase',
                    }}
                  >
                    Antes de ordenar
                  </Text>

                  <Text
                    style={{
                      color:
                        '#F2F2F2',
                      fontSize:
                        13,
                      lineHeight:
                        19,
                      marginTop:
                        5,
                    }}
                  >
                    {product.menu_note.trim()}
                  </Text>
                </View>
              )}

              <TouchableOpacity
                onPress={onContinue}
                activeOpacity={0.85}
                style={{
                  minHeight:
                    50,
                  borderRadius:
                    12,
                  backgroundColor:
                    theme.primary,
                  alignItems:
                    'center',
                  justifyContent:
                    'center',
                  marginTop:
                    20,
                  paddingHorizontal:
                    18,
                }}
              >
                <Text
                  style={{
                    color:
                      '#111111',
                    fontSize:
                      13,
                    fontWeight:
                      '900',
                  }}
                >
                  {continueLabel}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
