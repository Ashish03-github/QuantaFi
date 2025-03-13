const config = {
    billName:"Enter Bill Name",
    amount:"Enter Amount",
    dueDatePlaceholder:"Enter Due Date",
    infoPlaceholder:"leave this un-selected to make one time bill. \n Tap on same button to make it un-selected",
    categoriesPlaceholder:"Select Category",
    paymentPlaceholder:"Enter Payment Method",
    notePlaceholder:"Enter Note",
    preferenceText:"Set Reminder Preferences",
    dayBeforeDate:"Days before due date",
    timeForNotification:"Time of day for the notification"
}


export const UpcommingBillsData = [
    {
        id:0,
        name:"Electricity Bill",
        details:"This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.",
        price:"$150",
        duration:"Monthly",
        categories:[
          {
            id:0,
            name:"Utilities"
          },
          {
            id:1,
            name:"Credit Cards"
          }
        ],
        due_date:"30 Jan 2025"
    },
    {
    id:1,
    name:"Electricity Bill",
    details:"This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.",
    price:"$120",
    duration:"Monthly",
    categories:[
        {
        id:0,
        name:"Utilities"
        },
        {
        id:1,
        name:"Credit Cards"
        }
    ],
    due_date:"30 Jan 2025"
    },
    {
    id:2,
    name:"Electricity Bill",
    details:"This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.",
    price:"$170",
    duration:"Monthly",
    categories:[
        {
        id:0,
        name:"Utilities"
        },
        {
        id:1,
        name:"Credit Cards"
        }
    ],
    due_date:"30 Jan 2025"
    }
]

export const PastBillsData = [
    {
        id:0,
        name:"Credit Card Bill",
        details:"This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.",
        price:"$200",
        duration:"Monthly",
        categories:[
            {
            id:0,
            name:"Utilities"
            },
            {
            id:1,
            name:"Credit Cards"
            }
        ],
        due_date:"30 Jan 2025"
    },
    {
    id:1,
    name:"Credit Card Bill",
    details:"This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.",
    price:"$150",
    duration:"Monthly",
    categories:[
        {
        id:0,
        name:"Utilities"
        },
        {
        id:1,
        name:"Credit Cards"
        }
    ],
    due_date:"30 Jan 2025"
    },
    {
    id:2,
    name:"EMI Bill",
    details:"This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.",
    price:"$180",
    duration:"Monthly",
    categories:[
        {
        id:0,
        name:"Utilities"
        },
        {
        id:1,
        name:"Credit Cards"
        }
    ],
    due_date:"30 Jan 2025"
    }
    
]

export const DaysBeforeDueDate = [
    {
        value:"1",
        label:"1 Week"
    },
    {
        value:"2",
        label:"3 Week"
    },
    {
        value:"3",
        label:"3 Week"
    },
    {
        value:"4",
        label:"4 Week"
    }
]

export const generateTimeSlots = () => {
    const timeSlots = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const period = hour < 12 ? "AM" : "PM";
        let formattedHour = hour % 12 === 0 ? 12 : hour % 12;
        const formattedMinute = minute.toString().padStart(2, '0');
        
        timeSlots.push({
          value: `${hour}:${formattedMinute}`, // 24-hour format
          label: `${formattedHour}:${formattedMinute} ${period}` // 12-hour format
        });
      }
    }
    return timeSlots;
};

export const paymentStatus = [
    {
        label:"Paid",
        valeu:"Paid"
    },
    {
        label:"Unpaid",
        valeu:"Unpaid"
    },
    {
        label:"Overdue",
        valeu:"Overdue"
    }
]

export const formatDate = (dateString:string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
};
export default config;