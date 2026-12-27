function DishCard({ name, price, image, popular, soldOut, onOrder }) {
  return (
    <div
      className={soldOut ? "card card--soldout" : "card"}
      onClick={soldOut ? undefined : onOrder}
    >
      <div className="card-image">
        <img src={image} alt={name} />
        {popular && <span className="badge">⭐ Popular</span>}
      </div>
      <div className="card-content">
        <h3>{name}</h3>
        <p className="price">{price.toLocaleString()} ៛</p>
        <button disabled={soldOut}>{soldOut ? "Sold out" : "Order"}</button>
      </div>
    </div>
  );
}

export default DishCard;