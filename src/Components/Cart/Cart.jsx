import scss from "./Cart.module.scss";
import Buissnes from "../../assets/Buissnes.svg";
import Folder from "../../assets/Folder.svg";
import Folder_mob from "../../assets/Folder_8.svg";

const bloc = [
  {
    image: Buissnes,
    p: "V.1",
    span: "Результат вашего обучения",
  },
  {
    image: Buissnes,
    p: "V.2",
    span: "Результат вашего обучения",
  },
  {
    image: Buissnes,
    p: "V.3",
    span: "Результат вашего обучения",
  },
];

function Cart() {
  return (
    <section className={scss.Cart}>
      <div className={scss.container}>
        {bloc.map((item, index) => (
          <div className={scss.bloc} key={index}>
            <img src={item.image} alt="" />
            <div className={scss.title_p_span}>
              <p>{item.p}</p>
              <span>{item.span}</span>
            </div>
          </div>
        ))}
      </div>
      <div className={scss.contai_title}>
        <div className={scss.logo}>
          <img className={scss.Folder} src={Folder} alt="" />
          <div className={scss.Folder_mob}>
            <img src={Folder_mob} alt="" />
          </div>
        </div>
        <div className={scss.title}>
          <h1>
            Максимальная <br /> белизна
          </h1>
          <span>
            Для повышения белизны, гладкости <br /> и мягкости в состав бумажной
            массы <br />
            вводят белые минеральные вещества: <br /> мел, тальк, каолин и др.
            Эта операция <br /> называется наполнением.
          </span>
          <span>
            Отлив бумажного листа осуществляют <br /> на бумагоделательной
            машине,
            <br />
            важнейшей частью которой является <br /> непрерывно движущаяся (как{" "}
            <br />
            транспортер) металлическая или <br /> капроновая сетка.
          </span>
        </div>
        <div className={scss.title_mob}>
          <h1>Максимальная белизна</h1>
          <span>
            Для повышения белизны, гладкости и мягкости в состав бумажной массы
            вводят белые минеральные вещества: мел, тальк, каолин и др. Эта
            операция называется наполнением.
          </span>
          <span>
            Отлив бумажного листа осуществляют на бумагоделательной машине,
            важнейшей частью которой является непрерывно движущаяся (как{" "}
            транспортер) металлическая или капроновая сетка.
          </span>
        </div>
      </div>
    </section>
  );
}

export default Cart;
