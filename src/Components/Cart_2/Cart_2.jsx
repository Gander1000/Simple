import scss from "./Cart_2.module.scss";
import Frame from "../../assets/Frame 208.svg";
import Arrow from "../../assets/Arrow 1.svg";

const bloc = [
  {
    image: Frame,
    h1: "Упаковка",
    p: "Тираж: от 50 штук",
    span: "Сделано из крафт-бумаги или плотного картона. Упаковки имеют различные формы и расцветки, изготовим форму под заказ.",
    button: "Подробнее",
    S: Arrow,
  },
    {
    image: Frame,
    h1: "Упаковка",
    p: "Тираж: от 50 штук",
    span: "Сделано из крафт-бумаги или плотного картона. Упаковки имеют различные формы и расцветки, изготовим форму под заказ.",
    button: "Подробнее",
    S: Arrow,
  },
    {
    image: Frame,
    h1: "Упаковка",
    p: "Тираж: от 50 штук",
    span: "Сделано из крафт-бумаги или плотного картона. Упаковки имеют различные формы и расцветки, изготовим форму под заказ.",
    button: "Подробнее",
    S: Arrow,
  },
    {
    image: Frame,
    h1: "Упаковка",
    p: "Тираж: от 50 штук",
    span: "Сделано из крафт-бумаги или плотного картона. Упаковки имеют различные формы и расцветки, изготовим форму под заказ.",
    button: "Подробнее",
    S: Arrow,
  },
];

function Cart_2() {
  return (
    <section className={scss.Cart_2}>
      <div className={scss.container}>
        {bloc.map((item, index) => (
          <div className={scss.bloc} key={index}>
            <img src={item.image} alt="" />
            <h1>{item.h1}</h1>
            <p>{item.p}</p>
            <span>{item.span}</span>
            <button>{item.button}<img src={item.S} alt="" /></button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cart_2;
