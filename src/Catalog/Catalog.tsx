import { catalog } from "./catalogData";
import componentStyles from "./Catalog.module.css";

const THUMBNAIL_DIRECTORY = "/kenney_furniture-kit/Side";

export const Catalog = () => {
  return (
    <>
      <h2 className={componentStyles.title}>Catalog</h2>
      <ul className={componentStyles.list}>
        {catalog.map((item) => (
          <li key={item.fileName} className={componentStyles.item}>
            <img
              className={componentStyles.thumbnail}
              src={`${THUMBNAIL_DIRECTORY}/${item.fileName}.png`}
              alt={item.name}
            />
            <span className={componentStyles.name}>{item.name}</span>
          </li>
        ))}
      </ul>
    </>
  );
};
