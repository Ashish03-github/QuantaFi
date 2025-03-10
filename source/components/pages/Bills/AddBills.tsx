import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { Button, Content, Dropdown, InputBox } from '../../common'
import Animated from 'react-native-reanimated'
import { SCREEN_HEIGHT } from '../../../theme/layout'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { FontSize } from '../../../theme/variables'
import config from './config'
import { ButtonProps } from '../../common/Button'
import Calander from '../../../../assets/icons/Calander'
import Dollar from '../../../../assets/icons/Dollar'
import BillCheck from '../../../../assets/icons/BillCheck'
import Material from '../../../../assets/icons/Material'
import Payment from '../../../../assets/icons/Payment'
import Note from '../../../../assets/icons/Note'


const AddBills = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(
        ()=>styleFn(Colors, Fonts, Layout),
        [Colors, Fonts, Layout]
    )
    const [billDuration, setBillDuration] = useState
    <'Monthly' | 'Yearly' | 'Quaterly'| ''>('');

    const buttons:ButtonProps[] = [
        {
            label: 'Monthly',
            withGradient: false,
            style: [
              styles.button,
              {
                borderColor: billDuration === 'Monthly' ? Colors.primaryColor : Colors.backgroundColor2,
              },
            ],
            textStyle: {
              color: billDuration === 'Monthly' ? Colors.primaryColor : Colors.white,
              ...Fonts.sz12
            },
            onPress: () => billDuration==="Monthly"? setBillDuration(''): setBillDuration("Monthly"),
        },
        {
            label: 'Quaterly',
            withGradient: false,
            style: [
              styles.button,
              {
                marginLeft: 5,
                borderColor: billDuration === 'Quaterly' ? Colors.primaryColor : Colors.backgroundColor2,
              },
            ],
            textStyle: {
              color: billDuration === 'Quaterly' ? Colors.primaryColor : Colors.white,
              ...Fonts.sz12
            },
            onPress: () => billDuration==="Quaterly"? setBillDuration(''): setBillDuration("Quaterly"),
        },
        {
            label: 'Yearly',
            withGradient: false,
            style: [
              styles.button,
              {
                marginLeft: 5,
                borderColor: billDuration === 'Yearly' ? Colors.primaryColor : Colors.backgroundColor2,
              },
            ],
            textStyle: {
              color: billDuration === 'Yearly' ? Colors.primaryColor : Colors.white,
              ...Fonts.sz12
            },
            onPress: () => billDuration==="Yearly"? setBillDuration(''): setBillDuration("Yearly"),
        },,
    ]

    const renderDurationSelction = () =>(
        <View style={{paddingHorizontal:16}}>
            <View style={{flexDirection:"row",marginTop:16,justifyContent:"flex-end"}}>
                {buttons.map(button =>(
                    <Button key={button.label} {...button} />
                ))}
            </View>
            <Text style={styles.infoTextStyle}>{config.infoPlaceholder}</Text>
        </View>
    )

  return (
   <Content
    headerText='Add Bill'
   >
      <ScrollView
        contentContainerStyle={{height:SCREEN_HEIGHT}}
        showsVerticalScrollIndicator={false}>

            <InputBox
                label='Bill Name'
                placeholder={config.billName}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.subContainerStyle}
                icon={<BillCheck/>}
            />

            <InputBox
                label='Amount'
                placeholder={config.amount}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.subContainerStyle}
                icon={<Dollar/>}
            />

            <InputBox
                label='Due Date'
                placeholder={config.dueDatePlaceholder}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.subContainerStyle}
                icon={<Calander />}
            />

            {renderDurationSelction()}

            <InputBox
                label='Category'
                placeholder={config.categoriesPlaceholder}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.subContainerStyle}
                icon={<Material/>}
            />

            <InputBox
                label='Payment Method'
                placeholder={config.paymentPlaceholder}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.subContainerStyle}
                icon={<Payment/>}
            />

            <InputBox
                label='Note'
                placeholder={config.notePlaceholder}
                multiline={true}
                numberOfLines={3}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.noteSubContainerStyle}
                icon={<Note/>}
            />

            <View style={styles.sepratorLineStyle}/>

            <View style={{marginTop:20}}>
                <View>
                    <Text style={{color:"white",fontSize:14}}>{config.preferenceText}</Text>
                </View>
                <View style={{flexDirection:"row",paddingTop:8}}>
                    <View style={{flex:0.5}}>
                        <Text style={{color:"white",fontSize:12}}>{config.dayBeforeDate}</Text>
                        <Dropdown
                            value=''
                            placeholder='1 week'
                            onChange={()=>{}}
                            dropdownPosition="top"
                            data={[
                                {
                                    label:"1 Week",
                                    value:"1 Week"
                                },
                                {
                                    label:"2 Week",
                                    value:"2 Week"
                                }
                            ]}
                            placeholderTextStyle={styles.selectedTextStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            containerStyle={styles.dropDownContainerStyle}
                            style={styles.dropDownStyle}
                        />
                    </View>
                    <View style={{flex:0.5}}>
                        <Text style={{color:"white",fontSize:12}}>{config.timeForNotification}</Text>
                        <Dropdown
                            value=''
                            placeholder='12:30 PM'
                            onChange={()=>{}}
                            data={[]}
                            placeholderTextStyle={styles.selectedTextStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            containerStyle={styles.dropDownContainerStyle}
                            style={styles.dropDownStyle}
                        />
                    </View>
                </View>
            </View>

            <Button 
                label='Save' 
                withGradient={false}
                textStyle={{
                    fontSize:20
                }}
                style={{
                    backgroundColor:Colors.backgroundColor2,
                    height:72,
                    borderRadius:100,
                    marginTop:30
                }} 
            />

        </ScrollView>
   </Content>
  )
}


const styleFn = (
    Colors:ThemeColors,
    Fonts:ThemeFonts,
    Layout:ThemeLayout
) => StyleSheet.create({
    containerStyle:{
        ...Layout.alignItemSelfCenter,
        marginTop:14
    },
    subContainerStyle:{
        backgroundColor:Colors.backgroundColor2,
        height:SCREEN_HEIGHT*0.07
    },
    noteContainerStyle:{
        ...Layout.alignItemSelfCenter,
        marginTop:12
    },
    noteSubContainerStyle:{
        height:SCREEN_HEIGHT*0.13,
        ...Layout.alignItemsStart,
        backgroundColor:Colors.backgroundColor2,
    },
    durationFontText:{
        ...Fonts.sz10
    },
    durationButtonStyle: {
        marginHorizontal:4,
        paddingVertical:6,
        paddingHorizontal:16,
    },
    infoTextStyle:{
        alignSelf:"flex-end",
        color:Colors.white,
        ...Fonts.sz10,
        marginTop:8,
        lineHeight:14
    },
    sepratorLineStyle:{
        marginTop:30,
        borderWidth:0.5,
        borderColor:Colors.backgroundColor2,
    },
    dropDownStyle:{
        paddingVertical:4,
        marginTop:10,
        paddingHorizontal:10
    },
    dropDownContainerStyle:{
        paddingVertical:0,
        width:90
    },
    selectedTextStyle:{
        fontSize:10
    },
    button: {
        paddingVertical: 3,
        paddingHorizontal: 15,
        borderWidth: 1,
    }
})

export default AddBills