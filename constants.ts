
import { Post, PostCategory } from './types';

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'รวม 5 ร้าน Multi-brand ในซีเหมินติงที่สายสตรีทต้องโดน!',
    author: 'วิน สายลุย',
    content: 'ใครมาไต้หวันแล้วไม่แวะ Ximending ถือว่าพลาดมาก โดยเฉพาะร้านที่มีรองเท้าหายากๆ และเสื้อผ้าแบรนด์ Local ของไต้หวันเองที่คัตติ้งเนี้ยบมาก...',
    category: PostCategory.Clothes,
    date: '2024-05-20',
    imageUrl: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80',
    likes: 342
  },
  {
    id: '2',
    title: 'รีวิวนาฬิกามือสองย่านกู่ถิง สภาพกริบ ราคาดีกว่าไทยเยอะ',
    author: 'พี่เอก เซียนนาฬิกา',
    content: 'วันนี้พามาทัวร์ร้านนาฬิกาวินเทจแถวสถานี Guting ครับ มีทั้ง Rolex, Omega และแบรนด์ญี่ปุ่นหายาก สภาพนางฟ้าทุกเรือน...',
    category: PostCategory.Watches,
    date: '2024-05-19',
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
    likes: 156
  },
  {
    id: '3',
    title: 'แต่งตัวหน้าหนาวที่ไทเปยังไงให้ดูแพง? แชร์ทริคเลเยอร์เสื้อผ้า',
    author: 'น้องแพร สไตล์ลิสต์',
    content: 'ช่วงนี้ไทเปเริ่มหนาวแล้วค่ะ แพรมีทริคการแมตช์เสื้อโค้ทกับหมวกไหมพรมให้ดูเป็นสาวไต้หวันชิคๆ มาฝากกัน...',
    category: PostCategory.Styling,
    date: '2024-05-18',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    likes: 521
  },
  {
    id: '4',
    title: 'ร้านแว่นตาคัสตอมในย่านซงซาน งานคราฟท์ที่ควรมีไว้ครอบครอง',
    author: 'บาส แว่นเท่',
    content: 'ไปเจอร้านแว่นเล็กๆ ที่เขาตัดกรอบให้เข้ากับรูปหน้าเราโดยเฉพาะ วัสดุพรีเมียมมาก ใส่แล้วมั่นใจขึ้นเยอะเลยครับ...',
    category: PostCategory.Accessories,
    date: '2024-05-17',
    imageUrl: 'https://images.unsplash.com/photo-1511499767350-a1590fdb7307?auto=format&fit=crop&w=800&q=80',
    likes: 89
  },
  {
    id: '5',
    title: 'Sneaker Head ห้ามพลาด! แหล่งรวมรองเท้ารุ่น Limited ที่เถาหยวน',
    author: 'กอล์ฟ รองเท้าซิ่ง',
    content: 'หลายคนอาจจะไม่รู้ว่าที่เถาหยวนมี Outlet และร้านลับที่หลุดไซส์รองเท้าแรร์ๆ เยอะมาก วันนี้ผมคัดมาให้ 3 ร้านเด็ด...',
    category: PostCategory.Shoes,
    date: '2024-05-16',
    imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80',
    likes: 275
  },
  {
    id: '6',
    title: 'คาเฟ่เปิดใหม่ในจงซาน ถ่ายรูปสวย แสงดี สไตล์มินิมอล',
    author: 'เมย์ สายคาเฟ่',
    content: 'สายคอนเทนต์ต้องมาที่นี่ค่ะ นอกจากกาแฟจะดีแล้ว มุมถ่ายรูปคือ 10/10 แต่งตัวแนวเอิร์ธโทนมาคือเข้าสุดๆ...',
    category: PostCategory.Lifestyle,
    date: '2024-05-15',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    likes: 412
  }
];
