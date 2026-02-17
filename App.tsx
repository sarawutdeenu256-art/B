
import React, { useState } from 'react';
import Layout from './components/Layout';
import PostCard from './components/PostCard';
import AIAdvisor from './components/AIAdvisor';
import { Post, PostCategory } from './types';
import { MOCK_POSTS } from './constants';
import { generatePostImage } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: PostCategory.Clothes });
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [filter, setFilter] = useState<PostCategory | 'all'>('all');

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setActiveTab('post-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingImage(true);
    
    // AI helps generate an editorial image for the fashion post
    const aiImage = await generatePostImage(newPost.title, newPost.category);
    
    const post: Post = {
      id: Date.now().toString(),
      title: newPost.title,
      author: 'Fashionista ThaiWan',
      content: newPost.content,
      category: newPost.category,
      date: new Date().toISOString().split('T')[0],
      imageUrl: aiImage || `https://picsum.photos/seed/${Math.random()}/800/400`,
      likes: 0
    };

    setPosts([post, ...posts]);
    setIsCreating(false);
    setNewPost({ title: '', content: '', category: PostCategory.Clothes });
    setIsGeneratingImage(false);
    setActiveTab('home');
  };

  const goHome = () => {
    setActiveTab('home');
    setSelectedPost(null);
  };

  const filteredPosts = filter === 'all' 
    ? posts 
    : posts.filter(p => p.category === filter);

  return (
    <Layout onHomeClick={goHome} onAddPostClick={() => setIsCreating(true)}>
      {activeTab === 'home' && (
        <div className="space-y-12 animate-fade-in">
          {/* Hero Section */}
          <section className="relative h-[400px] rounded-[3rem] overflow-hidden group shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&w=1600&q=80" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              alt="Fashion in Taiwan"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-12">
              <div className="max-w-2xl space-y-4">
                <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-white/30">
                  Taiwan Lifestyle & Fashion Hub
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">
                  อัปเดตเทรนด์ <span className="text-rose-400">ช้อปไอเทมเด็ด</span> กลางไทเป
                </h2>
                <p className="text-white/80 text-lg font-medium max-w-lg">
                  พื้นที่สำหรับคนไทยในไต้หวัน แชร์พิกัดร้านเสื้อผ้า รองเท้า และไลฟ์สไตล์สุดชิค
                </p>
                <button 
                  onClick={() => setIsCreating(true)}
                  className="mt-4 bg-white text-slate-900 px-8 py-4 rounded-2xl font-black hover:bg-rose-400 hover:text-white transition-all inline-flex items-center gap-2 group"
                >
                  เริ่มแชร์ลุคของคุณ <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
          </section>

          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto pb-6 scrollbar-hide items-center">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2 whitespace-nowrap">Filter By:</span>
            <button 
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-2xl text-sm font-black transition-all whitespace-nowrap border-2 ${filter === 'all' ? 'bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-200' : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300'}`}
            >
              All Items
            </button>
            {Object.values(PostCategory).map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-3 rounded-2xl text-sm font-black transition-all whitespace-nowrap border-2 ${filter === cat ? 'bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-200' : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPosts.map(post => (
              <PostCard key={post.id} post={post} onClick={handlePostClick} />
            ))}
            {filteredPosts.length === 0 && (
              <div className="col-span-full py-20 text-center space-y-6">
                <div className="w-24 h-24 bg-slate-100 rounded-[2rem] flex items-center justify-center mx-auto text-slate-300 text-4xl">
                  <i className="fas fa-shirt"></i>
                </div>
                <div>
                  <p className="text-slate-800 text-xl font-black">ยังไม่มีไอเทมในหมวดนี้</p>
                  <p className="text-slate-400 font-medium">ร่วมแชร์พิกัดร้านเด็ดเป็นคนแรกของกลุ่มเลย!</p>
                </div>
                <button onClick={() => setIsCreating(true)} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-black hover:bg-slate-800">สร้างโพสต์เลย</button>
              </div>
            )}
          </section>
        </div>
      )}

      {activeTab === 'post-detail' && selectedPost && (
        <div className="max-w-4xl mx-auto animate-fade-in pb-20">
          <button 
            onClick={goHome}
            className="mb-8 flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors font-black text-sm uppercase tracking-widest group"
          >
            <i className="fas fa-chevron-left group-hover:-translate-x-1 transition-transform"></i> 
            Back to Explore
          </button>
          
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-50">
            <div className="relative h-[500px]">
              <img src={selectedPost.imageUrl} className="w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <span className="bg-rose-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg mb-4 inline-block">
                  {selectedPost.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] tracking-tighter">
                  {selectedPost.title}
                </h1>
              </div>
            </div>

            <div className="p-10 md:p-16">
              <div className="flex items-center gap-4 mb-12 pb-8 border-b border-slate-50">
                 <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-rose-100 rounded-3xl flex items-center justify-center text-indigo-400">
                   <i className="fas fa-user-tie text-2xl"></i>
                 </div>
                 <div>
                    <p className="font-black text-slate-900 text-xl leading-tight">{selectedPost.author}</p>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-1">
                      Posted on {new Date(selectedPost.date).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                 </div>
              </div>

              <div className="prose prose-slate prose-xl max-w-none text-slate-600 leading-[1.8] space-y-8 font-medium">
                {selectedPost.content.split('\n').map((para, i) => (
                  <p key={i} className="whitespace-pre-wrap">{para}</p>
                ))}
              </div>

              <div className="mt-20 flex items-center justify-between">
                 <div className="flex gap-4">
                    <button className="flex items-center gap-3 bg-slate-900 text-white px-10 py-4 rounded-[1.5rem] transition-all font-black hover:scale-105 active:scale-95 shadow-xl shadow-slate-200">
                      <i className="fas fa-heart text-rose-400"></i> {selectedPost.likes} Likes
                    </button>
                    <button className="w-14 h-14 bg-slate-100 text-slate-600 rounded-[1.5rem] flex items-center justify-center hover:bg-slate-200 transition-all">
                      <i className="fas fa-bookmark"></i>
                    </button>
                 </div>
                 <button className="w-14 h-14 bg-slate-100 text-slate-600 rounded-[1.5rem] flex items-center justify-center hover:bg-slate-200 transition-all">
                   <i className="fas fa-share-nodes"></i>
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modern Post Creation Drawer/Modal */}
      {isCreating && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] overflow-hidden animate-scale-up border border-white/20">
            <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">แบ่งปันพิกัดไอเทม</h2>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Share your fashion find in Taiwan</p>
              </div>
              <button onClick={() => setIsCreating(false)} className="w-12 h-12 rounded-2xl hover:bg-slate-200 text-slate-400 transition-all flex items-center justify-center">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <form onSubmit={handleCreatePost} className="p-10 space-y-8 overflow-y-auto max-h-[70vh] scrollbar-hide">
              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">ชื่อเรื่อง / ชื่อร้าน / รุ่นสินค้า</label>
                <input 
                  required
                  type="text" 
                  value={newPost.title}
                  onChange={e => setNewPost({...newPost, title: e.target.value})}
                  placeholder="เช่น รีวิวแว่นตา Gentle Monster ย่านซิ่นอี้..."
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all text-slate-900 font-black text-lg placeholder:text-slate-300"
                />
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">เลือกหมวดหมู่ไอเทม</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {Object.values(PostCategory).map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewPost({...newPost, category: cat})}
                      className={`px-3 py-4 rounded-2xl text-[10px] font-black transition-all border-2 ${
                        newPost.category === cat 
                          ? 'bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-200' 
                          : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">รายละเอียดพิกัดหรือรีวิว</label>
                <textarea 
                  required
                  rows={6}
                  value={newPost.content}
                  onChange={e => setNewPost({...newPost, content: e.target.value})}
                  placeholder="แชร์พิกัดร้าน ราคา ความประทับใจ หรือทริคการแต่งตัวของคุณ..."
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none transition-all text-slate-900 font-medium placeholder:text-slate-300 resize-none leading-relaxed"
                ></textarea>
              </div>
              
              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={isGeneratingImage}
                  className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black shadow-2xl shadow-slate-200 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:scale-100"
                >
                  {isGeneratingImage ? (
                    <>
                      <div className="w-5 h-5 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                      กำลังแต่งภาพรีวิวระดับแมกกาซีน...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sparkles"></i> โพสต์รีวิวทันที
                    </>
                  )}
                </button>
                <p className="text-center text-[10px] text-slate-400 mt-6 font-bold uppercase tracking-widest">
                  AI will automatically generate a professional image for your post
                </p>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAdvisor />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-scale-up { animation: scale-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </Layout>
  );
};

export default App;
