import React from 'react';
import { Text, TextInput } from '../../../context/AppZoom';
import {
  Switch,
  TouchableOpacity,
  View,
} from 'react-native';

import { withAlpha } from '../../../theme/brandStyles';
import {
  createEmptyProductPresentationForm,
  createPresentationOption,
  ProductPresentationForm,
} from '../../../services/productPresentationService';

interface ProductPresentationsEditorProps {
  value: ProductPresentationForm;
  onChange: (value: ProductPresentationForm) => void;
  primaryColor: string;
  disabled?: boolean;
}

export function ProductPresentationsEditor({
  value,
  onChange,
  primaryColor,
  disabled = false,
}: ProductPresentationsEditorProps) {
  const updateOption = (
    clientId: string,
    patch: Partial<ProductPresentationForm['options'][number]>,
  ): void => {
    onChange({
      ...value,
      options: value.options.map(option =>
        option.clientId === clientId
          ? { ...option, ...patch }
          : option,
      ),
    });
  };

  const moveOption = (
    index: number,
    direction: -1 | 1,
  ): void => {
    const target = index + direction;
    if (
      target < 0 ||
      target >= value.options.length
    ) {
      return;
    }

    const next = [...value.options];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);

    onChange({
      ...value,
      options: next,
    });
  };

  const removeOption = (
    clientId: string,
  ): void => {
    if (value.options.length <= 2) {
      return;
    }

    onChange({
      ...value,
      options: value.options.filter(
        option => option.clientId !== clientId,
      ),
    });
  };

  const handleToggle = (
    enabled: boolean,
  ): void => {
    if (enabled) {
      const currentOptions =
        value.options.length > 0
          ? value.options
          : createEmptyProductPresentationForm().options;

      const hasAvailable =
        currentOptions.some(
          option => option.isAvailable,
        );

      onChange({
        ...createEmptyProductPresentationForm(),
        ...value,
        enabled: true,
        options: hasAvailable
          ? currentOptions
          : currentOptions.map(
              option => ({
                ...option,
                isAvailable: true,
              }),
            ),
      });
      return;
    }

    onChange({
      ...value,
      enabled: false,
    });
  };

  const defaultIndex =
    value.options.findIndex(
      option => option.isAvailable,
    );

  return (
    <View
      style={{
        marginTop: 16,
        borderWidth: 1,
        borderColor: value.enabled
          ? withAlpha(primaryColor, 0.58)
          : '#343434',
        borderRadius: 16,
        backgroundColor: value.enabled
          ? withAlpha(primaryColor, 0.06)
          : '#202020',
        padding: 14,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: '900',
            }}
          >
            Presentaciones / tamaños
          </Text>

          <Text
            style={{
              color: '#8A8A8A',
              fontSize: 10,
              lineHeight: 15,
              marginTop: 4,
            }}
          >
            Permite vender el mismo producto en distintos tamaños sin duplicarlo en el catálogo.
          </Text>
        </View>

        <Switch
          value={value.enabled}
          onValueChange={handleToggle}
          disabled={disabled}
          trackColor={{
            false: '#474747',
            true: withAlpha(primaryColor, 0.55),
          }}
          thumbColor={
            value.enabled
              ? primaryColor
              : '#BDBDBD'
          }
        />
      </View>

      {value.enabled ? (
        <View style={{ marginTop: 14 }}>
          <View
            style={{
              padding: 11,
              borderRadius: 13,
              backgroundColor: '#252525',
              borderWidth: 1,
              borderColor: '#363636',
              marginBottom: 10,
            }}
          >
            <Text
              style={{
                color: '#D0D0D0',
                fontSize: 10,
                lineHeight: 15,
              }}
            >
              El precio del producto es el precio base. El costo extra se suma según la presentación. La primera presentación disponible será la predeterminada.
            </Text>
          </View>

          {value.options.map((option, index) => (
            <View
              key={option.clientId}
              style={{
                padding: 12,
                borderRadius: 14,
                borderWidth: 1,
                borderColor:
                  index === defaultIndex
                    ? withAlpha(primaryColor, 0.52)
                    : '#363636',
                backgroundColor: '#242424',
                marginBottom: 9,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 7,
                    flex: 1,
                  }}
                >
                  <Text
                    style={{
                      color:
                        index === defaultIndex
                          ? primaryColor
                          : '#A5A5A5',
                      fontSize: 10,
                      fontWeight: '900',
                    }}
                  >
                    {index === defaultIndex
                      ? 'PREDETERMINADA'
                      : `PRESENTACIÓN ${index + 1}`}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    gap: 6,
                  }}
                >
                  <SmallButton
                    label="↑"
                    disabled={disabled || index === 0}
                    onPress={() => moveOption(index, -1)}
                  />
                  <SmallButton
                    label="↓"
                    disabled={
                      disabled ||
                      index === value.options.length - 1
                    }
                    onPress={() => moveOption(index, 1)}
                  />
                  <SmallButton
                    label="✕"
                    danger
                    disabled={
                      disabled ||
                      value.options.length <= 2
                    }
                    onPress={() =>
                      removeOption(option.clientId)
                    }
                  />
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 9,
                }}
              >
                <View
                  style={{
                    flexGrow: 2,
                    flexBasis: 180,
                    minWidth: 150,
                  }}
                >
                  <Text style={labelStyle}>
                    Nombre
                  </Text>
                  <TextInput
                    value={option.name}
                    onChangeText={name =>
                      updateOption(
                        option.clientId,
                        { name },
                      )
                    }
                    placeholder="Ej. Grande"
                    placeholderTextColor="#666666"
                    editable={!disabled}
                    style={inputStyle}
                  />
                </View>

                <View
                  style={{
                    flexGrow: 1,
                    flexBasis: 130,
                    minWidth: 120,
                  }}
                >
                  <Text style={labelStyle}>
                    Costo extra
                  </Text>
                  <TextInput
                    value={option.extraPrice}
                    onChangeText={extraPrice =>
                      updateOption(
                        option.clientId,
                        {
                          extraPrice:
                            sanitizeMoney(extraPrice),
                        },
                      )
                    }
                    placeholder="0.00"
                    placeholderTextColor="#666666"
                    keyboardType="decimal-pad"
                    editable={!disabled}
                    style={inputStyle}
                  />
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginTop: 10,
                }}
              >
                <Text
                  style={{
                    color: '#B8B8B8',
                    fontSize: 11,
                    fontWeight: '800',
                  }}
                >
                  Disponible
                </Text>
                <Switch
                  value={option.isAvailable}
                  onValueChange={isAvailable =>
                    updateOption(
                      option.clientId,
                      { isAvailable },
                    )
                  }
                  disabled={disabled}
                  trackColor={{
                    false: '#474747',
                    true: withAlpha(primaryColor, 0.55),
                  }}
                  thumbColor={
                    option.isAvailable
                      ? primaryColor
                      : '#BDBDBD'
                  }
                />
              </View>
            </View>
          ))}

          <TouchableOpacity
            onPress={() =>
              onChange({
                ...value,
                options: [
                  ...value.options,
                  createPresentationOption(
                    '',
                    '0',
                    value.options.length,
                  ),
                ],
              })
            }
            disabled={disabled}
            style={{
              minHeight: 42,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: withAlpha(primaryColor, 0.58),
              backgroundColor: withAlpha(primaryColor, 0.08),
              alignItems: 'center',
              justifyContent: 'center',
              opacity: disabled ? 0.55 : 1,
            }}
          >
            <Text
              style={{
                color: primaryColor,
                fontSize: 11,
                fontWeight: '900',
              }}
            >
              + AGREGAR PRESENTACIÓN
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
}

function SmallButton({
  label,
  onPress,
  disabled,
  danger = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
        minWidth: 34,
        height: 34,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: danger
          ? '#5A3434'
          : '#434343',
        backgroundColor: danger
          ? '#2B2020'
          : '#2B2B2B',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? 0.35 : 1,
      }}
    >
      <Text
        style={{
          color: danger
            ? '#E28B8B'
            : '#D2D2D2',
          fontWeight: '900',
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const labelStyle = {
  color: '#8F8F8F',
  fontSize: 9,
  fontWeight: '800' as const,
  marginBottom: 6,
};

const inputStyle = {
  minHeight: 44,
  borderWidth: 1,
  borderColor: '#3C3C3C',
  borderRadius: 11,
  paddingHorizontal: 11,
  color: '#FFFFFF',
  backgroundColor: '#1E1E1E',
};

function sanitizeMoney(
  value: string,
): string {
  const normalized = value
    .replace(',', '.')
    .replace(/[^0-9.]/g, '');

  const firstDot = normalized.indexOf('.');
  if (firstDot < 0) {
    return normalized;
  }

  return (
    normalized.slice(0, firstDot + 1) +
    normalized
      .slice(firstDot + 1)
      .replace(/\./g, '')
      .slice(0, 2)
  );
}
