
import React from 'react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onClick: (post: Post) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  return (
    <div 
      className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] transition-all duration-500 cursor-pointer group flex flex-col h-full border border-slate-50/50"
      onClick={() => onClick(post)}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-6 left-6">
          <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-slate-900 shadow-lg uppercase tracking-widest border border-white/50">
            {post.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
          <p className="text-white text-xs font-black uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
            Read Full Review
          </p>
        </div>
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 text-[10px]">
            <i className="fas fa-user-circle"></i>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">{post.author}</span>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{new Date(post.date).toLocaleDateString('th-TH')}</span>
          </div>
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-rose-500 transition-colors line-clamp-2 leading-tight tracking-tight">
          {post.title}
        </h3>
        <p className="text-sm text-slate-500 mb-6 line-clamp-3 flex-grow font-medium leading-relaxed">
          {post.content}
        </p>
        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
          <div className="flex items-center gap-5 text-slate-900 text-[10px] font-black tracking-widest">
            <span className="flex items-center gap-2">
              <i className="fas fa-heart text-rose-400"></i> {post.likes}
            </span>
            <span className="flex items-center gap-2 text-slate-300">
              <i className="far fa-comment"></i> 24
            </span>
          </div>
          <span className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all">
            <i className="fas fa-arrow-right text-[10px]"></i>
          </span>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
