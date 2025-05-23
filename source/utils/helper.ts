import { Platform } from "react-native";

export const getPastYearMonthRange = () => {
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const colors = ['#006D32', '#B84B38', '#002C38']
  
    const result = [];
    let index = 0;
    const currentDate = new Date();
    const startDate = new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), 1);

  
    while (
      startDate.getFullYear() < currentDate.getFullYear() ||
      (startDate.getFullYear() === currentDate.getFullYear() && startDate.getMonth() <= currentDate.getMonth())
    ) {
      if ( index > 2 ) index = 0
      result.push({
        totalBudget: 0, 
        totalExpenses: 0,
        month: ` ${monthNames[startDate.getMonth()]} ${startDate.getFullYear().toString()}`,
        color : colors[index]
      });
      startDate.setMonth(startDate.getMonth() + 1);
      index ++ 
    }
  
    return result
}

export const isPlatformIos = () =>{
  return Platform.OS === "ios" ? true : false
}