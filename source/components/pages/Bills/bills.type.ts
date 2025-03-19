export type BillCategory = {
    id: number;
    name: string;
};
  
export type BillTypeProps = {
    id: number;
    name: string;
    details: string;
    price: string;
    duration: string;
    categories: BillCategory[];
    due_date: string;
};