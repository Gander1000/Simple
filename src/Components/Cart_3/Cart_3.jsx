import scss from "./Cart_3.module.scss";
import Frame from "../../assets/Frame 225.svg";

const img = [
  {
    image:Frame,
  },
    {
    image:Frame,
  },
    {
    image:Frame,
  },
    {
    image:Frame,
  },
];

function Cart_3() {
  return (
    <section className={scss.Cart_3}>
      <div className={scss.container}>
        {img.map((item, index) => (
          <div className={scss.bloc} key={index}>
            <img src={item.image} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cart_3;
