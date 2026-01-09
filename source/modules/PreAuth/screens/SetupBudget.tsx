import {
  View,
  Text,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {useTheme} from '../../../hooks';
import {
  useGetCategory,
  useGetOrSaveBudget,
  useUpdateBudget,
} from '../../Budget/hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../../../theme/layout';
import {
  Button,
  Dropdown,
  IncDecInputBox,
  InputBox,
  SimpleButton,
} from '../../../components/common';
import {ButtonProps} from '../../../components/common/Button';
import {returnOnlyNumber} from '../../../utils/validations';
import {getMonthName} from '../../../utils/datetime';
import {
  ICategory,
  ISaveBudgetReq,
  ISaveBudgetRes,
} from '../../../hooks/index.type';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

interface ICat {
  label: string;
  value: string;
}

const SetupBudgetScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();

  const [currentBudget, setCurrentBudget] = React.useState<
    'Monthly' | 'Yearly'
  >('Monthly');
  const [activeCategories, setActiveCategories] = React.useState<ICat[]>([]);
  const [budgetItems, setBudgetItems] = React.useState<ICategory[]>([]);
  const [currentBudgetItem, setCurrentBudgetItem] = React.useState<{
    _id?: string;
    category: string;
    budget: string;
  }>({category: '', budget: ''});
  const [customCategoryName, setCustomCategoryName] = React.useState<{
    value: string;
    error: string;
  }>({value: '', error: ''});

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const {getCategoriesLoading, categories} = useGetCategory();
  const {getOrSaveBudgetLoading, getOrSaveBudget, budgetData} =
    useGetOrSaveBudget({
      noToast: true,
    });
  const {updateBudgetLoading, updateBudget} = useUpdateBudget({
    budgetId: budgetData?.budget._id,
  });

  useFocusEffect(
    React.useCallback(() => {
      const date = new Date();
      const currentMonth = date.getMonth();
      const currentYear = date.getFullYear();

      const formData: ISaveBudgetReq = {
        period: currentBudget,
        month: getMonthName(currentMonth),
        year: currentYear,
      };

      getOrSaveBudget(formData);
    }, [currentBudget]),
  );

  React.useEffect(() => {
    const tempCat: ICat[] = [];
    if (categories?.categories.length) {
      categories.categories.map(cat => {
        tempCat.push({label: cat, value: cat});
      });
    }
    tempCat.push({label: 'Add New +', value: 'addNew'});
    setActiveCategories(tempCat);
  }, [categories]);

  const buttons: ButtonProps[] = [
    {
      label: 'Monthly',
      withGradient: false,
      style: [
        styles.button,
        {
          borderColor:
            currentBudget === 'Monthly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color: currentBudget === 'Monthly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => setCurrentBudget('Monthly'),
    },
    // {
    //   label: 'Yearly',
    //   withGradient: false,
    //   style: [
    //     styles.button,
    //     {
    //       marginLeft: 5,
    //       borderColor:
    //         currentBudget === 'Yearly'
    //           ? Colors.primaryColor
    //           : Colors.backgroundColor2,
    //     },
    //   ],
    //   textStyle: {
    //     color: currentBudget === 'Yearly' ? Colors.primaryColor : Colors.white,
    //   },
    //   onPress: () => setCurrentBudget('Yearly'),
    // },
  ];

  const handleSaveBudget = async () => {
    const date = new Date();
    const currentMonth = date.getMonth();
    const currentYear = date.getFullYear();
    let totalBudget = 0;
    budgetItems.forEach(item => {
      totalBudget += Number(item.budgetedAmount);
    });

    const formData = {
      period: currentBudget,
      month: getMonthName(currentMonth),
      year: currentYear,
      totalBudget,
      categories: budgetItems,
    };
    //console.log(formData);
    // const data = await getOrSaveBudget(formData);
    const data = await updateBudget(formData);
    if (data?.success) {
      navigation.navigate('Home');
    }
  };

  return (
    <KeyboardAvoidingView
      testID="setup-screen"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      //contentContainerStyle={{ height:SCREEN_HEIGHT }}
      //enableOnAndroid={true}
      //extraScrollHeight={100}
      //keyboardShouldPersistTaps="handled"
      //showsVerticalScrollIndicator={false}
      style={styles.container}>
      <Image
        source={require('../../../../assets/images/budget.jpg')}
        style={[styles.image, StyleSheet.absoluteFill]}
      />
      <LinearGradient
        colors={Colors.postAuthGradient}
        style={[styles.image, StyleSheet.absoluteFill]}
      />

      <View style={styles.content}>
        <Image source={Colors.logo} style={styles.logo} />
        <Text testID="screen-heading" style={styles.subheading}>
          Set up your
        </Text>
        <Text style={styles.heading}>Budget</Text>
        <View style={styles.hrLine} />

        <View style={Layout.row}>
          {buttons.map(button => (
            <Button key={button.label} {...button} />
          ))}
        </View>

        {budgetItems.length ? (
          <View style={styles.budgetItems}>
            {budgetItems.map((item, index) => (
              <View key={item.name + index} style={styles.budgetItem}>
                <Text style={styles.budgetItemText}>{item.name}</Text>
                <View style={styles.budgetItemLine} />
                <Text style={styles.budgetItemText}>
                  ${item.budgetedAmount}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        <IncDecInputBox
          testID="budget-input-field"
          placeholder="0"
          value={currentBudgetItem.budget}
          keyboardType="number-pad"
          onChangeText={data =>
            setCurrentBudgetItem(prevVal => ({
              ...prevVal,
              budget: returnOnlyNumber((Number(data) * 1).toString()),
            }))
          }
          onIncrement={() =>
            setCurrentBudgetItem(prevVal => ({
              ...prevVal,
              budget: prevVal.budget
                ? (Number(prevVal.budget) + 100).toString()
                : '100',
            }))
          }
          onDecrement={() =>
            setCurrentBudgetItem(prevVal => ({
              ...prevVal,
              budget:
                Number(prevVal.budget) >= 100
                  ? (Number(prevVal.budget) - 100).toString()
                  : prevVal.budget,
            }))
          }
        />
        <View style={styles.dropdown}>
          <Text style={styles.dropdownLabel}>Category</Text>
          <Dropdown
            testID="category-dropdown"
            data={activeCategories}
            // dropdownPosition="auto"
            dropdownPosition="top"
            containerStyle={{width: Layout.screenWidth.width / 2}}
            dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
            value={currentBudgetItem.category}
            placeholder="Select Category"
            onChange={item =>
              setCurrentBudgetItem(prevVal => ({
                ...prevVal,
                category: item.value,
              }))
            }
            // style={styles.textBox}
            // textStyle={{marginRight: 10, width: 80}}
          />
        </View>
        {currentBudgetItem.category === 'addNew' && (
          <InputBox
            label="New Category Name"
            placeholder="Category Name"
            value={customCategoryName.value}
            error={customCategoryName.error}
            onChangeText={value => setCustomCategoryName({value, error: ''})}
            containerStyle={{alignSelf: 'center', marginTop: 20}}
            maxLength={20}
          />
        )}
        <SimpleButton
          testID="add-more-btn"
          label="Add More +"
          style={[Layout.selfEnd, {marginVertical: 25}]}
          labelStyle={{
            color:
              !(currentBudgetItem.budget && currentBudgetItem.category) ||
              currentBudgetItem.budget === '0' ||
              (currentBudgetItem.category === 'addNew' &&
                !customCategoryName.value)
                ? Colors.grey
                : Colors.primaryColor,
          }}
          disabled={
            !(currentBudgetItem.budget && currentBudgetItem.category) ||
            currentBudgetItem.budget === '0' ||
            (currentBudgetItem.category === 'addNew' &&
              !customCategoryName.value)
          }
          onPress={() => {
            const budgetItemsTemp = [...budgetItems];
            budgetItemsTemp.push({
              name:
                currentBudgetItem.category === 'addNew'
                  ? customCategoryName.value
                  : currentBudgetItem.category,
              actualSpent: 0,
              budgetedAmount: Number(currentBudgetItem.budget),
            });
            setBudgetItems(budgetItemsTemp);
            setCurrentBudgetItem({category: '', budget: ''});
            setCustomCategoryName({value: '', error: ''});
          }}
        />

        <Button
          testID="save-btn"
          label="Save"
          withGradient={false}
          style={{borderRadius: 100}}
          textStyle={Fonts.mediumFontSize}
          disabled={
            !budgetItems.length ||
            getOrSaveBudgetLoading ||
            getCategoriesLoading
          }
          onPress={handleSaveBudget}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      ...Layout.fill,
      ...Layout.justifyContentEnd,
      backgroundColor: Colors.backgroundColor,
      paddingBottom: 20,
    },
    image: {
      width: SCREEN_WIDTH,
      height: 300,
    },
    content: {paddingHorizontal: 25},
    logo: {
      height: 40,
      width: 40 * 0.833,
      marginBottom: 10,
    },
    heading: {
      ...Fonts.font400,
      ...Fonts.sz25,
      color: Colors.primaryColor,
    },
    subheading: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
    hrLine: {
      height: 7,
      width: 35,
      backgroundColor: Colors.primaryColor,
      borderRadius: 20,
      marginBottom: 30,
    },
    button: {
      paddingVertical: 3,
      paddingHorizontal: 15,
      borderWidth: 1,
    },
    budgetItems: {
      marginTop: 25,
      marginBottom: 15,
    },
    budgetItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginBottom: 10,
    },
    budgetItemText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
    budgetItemLine: {
      ...Layout.fill,
      borderBottomWidth: 1,
      borderColor: Colors.lightGrey,
      borderStyle: 'dashed',
      borderRadius: 20,
      marginHorizontal: 10,
    },
    dropdown: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
    },
    dropdownLabel: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginRight: 10,
    },
  });

export default SetupBudgetScreen;
