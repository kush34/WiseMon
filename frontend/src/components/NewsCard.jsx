
import PropTypes from "prop-types";
const NewsCard = ({news}) => {
  return (
    <div className='flex gap-2 justify-center items-center bg-card text-card-foreground border border-border hover:bg-accent hover:text-accent-foreground cursor-pointer rounded-xl'>
        <div className="image">
            <img className='w-80 rounded-xl h-40' src={`${news?.thumbnail?.resolutions ? `${news.thumbnail.resolutions[0].url}` : "https://placehold.co/1600x400"}`} alt="" />
        </div>
        <div className='w-1/2'>
            <div className="title font-medium text-lg">
                {news.title}
            </div>

            <div className="publisher text-sm text-muted-foreground">
                {news.publisher}
            </div>

            <div className="cursor-pointer publisher text-sm text-info">
                <a target="_blank" rel="noreferrer" href={`${news.link}`}>Link</a>
            </div>
        </div>
  </div>
  )
}

export default NewsCard

NewsCard.propTypes = {
  news: PropTypes.shape({
    title: PropTypes.string,
    publisher: PropTypes.string,
    link: PropTypes.string,
    thumbnail: PropTypes.shape({
      resolutions: PropTypes.arrayOf(PropTypes.shape({ url: PropTypes.string })),
    }),
  }),
};
