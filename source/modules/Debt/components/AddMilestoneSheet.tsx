import {View, Text, StyleSheet, GestureResponderEvent} from 'react-native';
import React, {useState} from 'react';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {
  Button,
  InputBox,
  IncDecInputBox,
  Dropdown,
} from '../../../components/common';
import {MilestonePayload, Milestone, MilestoneType} from '../types';
import {returnOnlyNumber} from '../../../utils/validations';
import SingleDatePicker from '../../../components/common/SingleDatePicker';
import {scale} from '../../../theme/scale';

interface AddMilestoneSheetProps {
  debtId: string;
  milestone?: Milestone;
  onSubmit: (data: MilestonePayload) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const milestoneTypes: {label: string; value: MilestoneType}[] = [
  {label: 'Payment Count', value: 'payment_count'},
  {label: 'Balance Threshold', value: 'balance_threshold'},
  {label: 'Date Based', value: 'date_based'},
  {label: 'Custom Amount', value: 'custom_amount'},
];

const AddMilestoneSheet: React.FC<AddMilestoneSheetProps> = ({
  debtId,
  milestone,
  onSubmit,
  loading = false,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const [name, setName] = useState({
    value: milestone?.name || '',
    error: '',
  });
  const [type, setType] = useState<MilestoneType>(
    milestone?.type || 'custom_amount',
  );
  const [targetValue, setTargetValue] = useState(
    milestone?.targetValue?.toString() || '',
  );
  const [targetDate, setTargetDate] = useState(milestone?.targetDate || '');

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const validate = (): boolean => {
    let isValid = true;
    const newName = {...name};

    if (!name.value.trim()) {
      newName.error = 'Milestone name is required';
      isValid = false;
    } else {
      newName.error = '';
    }

    if (type === 'date_based') {
      if (!targetDate) {
        isValid = false;
      }
    } else {
      if (!targetValue.trim()) {
        isValid = false;
      } else {
        const numValue = parseFloat(targetValue);
        if (isNaN(numValue) || numValue <= 0) {
          isValid = false;
        }
      }
    }

    setName(newName);
    return isValid;
  };

  const handleSave = async (event: GestureResponderEvent) => {
    if (!validate()) {
      return;
    }

    const payload: MilestonePayload = {
      debtId,
      name: name.value.trim(),
      type,
      targetValue: type === 'date_based' ? 0 : parseFloat(targetValue),
      targetDate: type === 'date_based' ? targetDate : undefined,
    };

    await onSubmit(payload);
  };

  return (
    <View style={{width: '100%'}}>
      {type !== 'date_based' && (
        <IncDecInputBox
          testID="milestone-amount-input"
          placeholder="0"
          value={targetValue}
          keyboardType="number-pad"
          onChangeText={data =>
            setTargetValue(returnOnlyNumber((Number(data) * 1).toString()))
          }
          onIncrement={() =>
            setTargetValue(prevVal =>
              prevVal ? (Number(prevVal) + 100).toString() : '100',
            )
          }
          onDecrement={() =>
            setTargetValue(prevVal =>
              Number(prevVal) >= 100
                ? (Number(prevVal) - 100).toString()
                : prevVal,
            )
          }
        />
      )}

      <View style={styles.dropdown}>
        <Text style={styles.dropdownLabel}>Milestone Type</Text>
        <Dropdown
          value={type}
          data={milestoneTypes}
          dropdownPosition="top"
          placeholder="Select Type"
          testID="milestone-type-dropdown"
          containerStyle={{width: Layout.screenWidth.width / 2.5}}
          dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
          style={{paddingVertical: scale(6), paddingHorizontal: scale(12)}}
          onChange={item => {
            setType(item.value as MilestoneType);
            setTargetValue('');
            setTargetDate('');
          }}
        />
      </View>

      {type === 'date_based' && (
        <View style={styles.datePickerContainer}>
          <Text style={styles.label}>Target Date</Text>
          <SingleDatePicker
            selectedDate={targetDate}
            onDateSelect={date => {
              setTargetDate(date);
            }}
            minimumDate={new Date().toISOString().split('T')[0]}
          />
        </View>
      )}

      <InputBox
        testID="milestone-name-input"
        label="Milestone Name"
        placeholder="e.g., First Payment, Balance Under $5K"
        value={name.value}
        error={name.error}
        onChangeText={value => setName({value, error: ''})}
        containerStyle={{alignSelf: 'center', marginBottom: 20}}
        maxLength={50}
      />

      <Button
        label="Save"
        testID="save-milestone-button"
        withGradient={false}
        disabled={loading}
        style={{borderRadius: 100}}
        textStyle={Fonts.mediumFontSize}
        onPress={handleSave}
        loading={loading}
      />
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    dropdown: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginBottom: 20,
    },
    dropdownLabel: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginRight: 10,
    },
    datePickerContainer: {
      marginBottom: 20,
      alignItems: 'center',
    },
    label: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginBottom: 10,
    },
  });

export default AddMilestoneSheet;
