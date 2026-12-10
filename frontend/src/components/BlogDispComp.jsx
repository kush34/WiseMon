import PropTypes from "prop-types";

const BlogDispComp = ({ image, title, content }) => {
  return (
    <div className="blog-card h-1/3 md:w-1/5 md:h-1/3 hover:scale-105 hover:ease-out">
      <div className="blogimages">
        <img
          className="rounded-xl"
          src={image ? image : "https://placehold.co/600x400"}
          alt="image placeholder"
        />
      </div>
      <div className="blog-title text-2xl font-semibold py-2">
        {title?.slice(0, 15) || "NoTitle"}
      </div>
      <div className="blog-description text-muted-foreground">
        {content?.slice(0, 30) || ""}
      </div>
    </div>
  );
};

BlogDispComp.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string,
  content: PropTypes.string,
};

export default BlogDispComp;
