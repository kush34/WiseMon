import PropTypes from "prop-types";

const TransactionCard = ({ expense }) => {
  return (
    <div className='flex justify-around border-b border-border py-2'>
        <div className="title w-1/4 flex justify-center">
            {expense?.description || "Not found"}
        </div>
        <div className="category w-1/4 flex justify-center">
            {expense?.category || '-'}
        </div>
        <div className="amount w-1/4 flex justify-center">
            {expense?.amount || "-"}
        </div>
        <div className="hidden md:flex justify-center time w-1/4 text-muted-foreground">
            {expense?.createdAt}
        </div>
    </div>
  )
}

TransactionCard.propTypes = {
  expense: PropTypes.shape({
    description: PropTypes.string,
    category: PropTypes.string,
    amount: PropTypes.number,
    createdAt: PropTypes.string,
  }),
};

export default TransactionCard
