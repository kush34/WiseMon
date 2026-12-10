import { Share, MessageCircle, Heart } from 'lucide-react';
import PostDate from './PostDate';
import PropTypes from "prop-types";

const PostCard = ({post}) => {
  return (
    <div className='w-full md:w-1/2 h-1/3 flex flex-col rounded justify-around bg-card text-card-foreground border border-border hover:bg-accent hover:text-accent-foreground'>
        <div className='flex justify-between'>
          <div className="post-title text-xl font-medium p-2">
              {post.title}
          </div>
          <div className='p-2 text-muted-foreground'>
          <PostDate createdAt={post.createdAt} />
          </div>
        </div>
        <div className="post-description p-2 h-1/3 overflow-hidden">
          {post.content}
        </div>
        <div className="action-post flex justify-between p-2">
            <div className="m-2 hover:scale-125 hover:text-destructive ease-out like"><Heart/></div>
            <div className="m-2 hover:scale-125 hover:text-success ease-out comment"><MessageCircle/></div>
            <div className="m-2 hover:scale-125 hover:text-info ease-out share"><Share/></div>
        </div>
    </div>
  )
}

export default PostCard

PostCard.propTypes = {
  post: PropTypes.shape({
    title: PropTypes.string,
    content: PropTypes.string,
    createdAt: PropTypes.string,
  }),
};
