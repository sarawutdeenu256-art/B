
export interface Post {
  id: string;
  title: string;
  author: string;
  content: string;
  category: PostCategory;
  date: string;
  imageUrl: string;
  likes: number;
}

export enum PostCategory {
  Clothes = 'เสื้อผ้า/แฟชั่น',
  Shoes = 'รองเท้า/Sneakers',
  Watches = 'นาฬิกา/เครื่องประดับ',
  Accessories = 'หมวก/แว่นตา/พร็อพ',
  Styling = 'สไตล์ลิ่ง/ลุคบุค',
  Lifestyle = 'การใช้ชีวิต/คาเฟ่',
  Travel = 'ที่เที่ยวถ่ายรูป',
  Visa = 'วีซ่าและเอกสาร'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
