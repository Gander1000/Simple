import scss from "./Logo.module.scss";
import Layer from "../../assets/Layer 2 copy.svg";
import Layer_2 from "../../assets/Layer 2 copy_2.svg";
import Layer_3 from "../../assets/Layer 2 copy_3.svg";

function Logo() {
  return (
    <section className={scss.Logo}>
      <div className={scss.title}>
        <h1>
          Простые вещи. <br /> Из бумаги
        </h1>
        <span>
          Бума́га (предположительно от итал. bombagia, <br /> первоисточником же
          считается иранский) — <br /> волокнистый материал с минеральными{" "}
          <br /> добавками.{" "}
        </span>
        <p className={scss.span_mob}>
          Бума́га (предположительно от итал. bombagia, первоисточником же
          считается иранский) — волокнистый материал с минеральными добавками.{" "}
        </p>
        <button>Каталог</button>
      </div>
      <div>
        <img className={scss.image} src={Layer} alt="" />
        <img className={scss.image_mob} src={Layer_2} alt="" />
        <img className={scss.image_mob_500} src={Layer_3} alt="" />
      </div>
    </section>
  );
}

export default Logo;
