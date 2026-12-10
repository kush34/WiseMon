import { format } from 'date-fns';
import PropTypes from "prop-types";

const PostDate = ({ createdAt }) => {
  const formattedDate = format(new Date(createdAt), "dd MMM ''yy");

  return <span>{formattedDate}</span>;
};

export default PostDate;

PostDate.propTypes = {
  createdAt: PropTypes.string,
};
