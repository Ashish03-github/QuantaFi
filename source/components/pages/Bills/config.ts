const config = {
    billName:'Enter bill name',
    amount:'Enter amount',
    dueDatePlaceholder:'Enter due date',
    infoPlaceholder:'leave this un-selected to make one time bill. \n Tap on same button to make it un-selected',
    categoriesPlaceholder:'Select Category',
    paymentPlaceholder:'Enter payment method',
    notePlaceholder:'Enter note',
    preferenceText:'Set Reminder Preference',
    dayBeforeDate:'Days before due date',
    timeForNotification:'Time of day for the notification',
};

export const UpcommingBillsData = [
    {
        id:0,
        name:'Electricity Bill',
        details:'This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.',
        price:'$150',
        duration:'Monthly',
        categories:[
          {
            id:0,
            name:'Utilities',
          },
          {
            id:1,
            name:'Credit Cards',
          },
        ],
        due_date:'30 Jan 2025',
    },
    {
    id:1,
    name:'Electricity Bill',
    details:'This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.',
    price:'$120',
    duration:'Monthly',
    categories:[
        {
        id:0,
        name:'Utilities',
        },
        {
        id:1,
        name:'Credit Cards',
        },
    ],
    due_date:'30 Jan 2025',
    },
    {
    id:2,
    name:'Electricity Bill',
    details:'This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.',
    price:'$170',
    duration:'Monthly',
    categories:[
        {
        id:0,
        name:'Utilities',
        },
        {
        id:1,
        name:'Credit Cards',
        },
    ],
    due_date:'30 Jan 2025',
    },
];

export const PastBillsData = [
    {
        id:0,
        name:'Credit Card Bill',
        details:'This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.',
        price:'$200',
        duration:'Monthly',
        categories:[
            {
            id:0,
            name:'Utilities',
            },
            {
            id:1,
            name:'Credit Cards',
            },
        ],
        due_date:'30 Jan 2025',
    },
    {
    id:1,
    name:'Credit Card Bill',
    details:'This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.',
    price:'$150',
    duration:'Monthly',
    categories:[
        {
        id:0,
        name:'Utilities',
        },
        {
        id:1,
        name:'Credit Cards',
        },
    ],
    due_date:'30 Jan 2025',
    },
    {
    id:2,
    name:'EMI Bill',
    details:'This is a dummy note used to fill the space. Nemo enim ipsam voluptatem quia voluptas sit.',
    price:'$180',
    duration:'Monthly',
    categories:[
        {
        id:0,
        name:'Utilities',
        },
        {
        id:1,
        name:'Credit Cards',
        },
    ],
    due_date:'30 Jan 2025',
    },

];

export const DaysBeforeDueDate = [
    {
        value:'1 day',
        label:'1 Day',
    },
    {
        value:'1 week',
        label:'1 Week',
    },
    {
        value:'2 week',
        label:'2 Week',
    },
    {
        value:'3 week',
        label:'3 Week',
    },
    {
        value:'4 week',
        label:'4 Week',
    },
];

export const generateTimeSlots = () => {
    const timeSlots = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const period = hour < 12 ? 'AM' : 'PM';
        let formattedHour = hour % 12 === 0 ? 12 : hour % 12;
        const formattedMinute = minute.toString().padStart(2, '0');

        timeSlots.push({
          value: `${hour}:${formattedMinute}`,
          label: `${formattedHour}:${formattedMinute} ${period}`,
        });
      }
    }
    return timeSlots;
};

export const paymentStatus = [
    {
        label:'Paid',
        value:'Paid',
    },
    {
        label:'Unpaid',
        value:'Unpaid',
    },
    {
        label:'Overdue',
        value:'Overdue',
    },
];

export const formatDate = (dateString:string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
};
export default config;
