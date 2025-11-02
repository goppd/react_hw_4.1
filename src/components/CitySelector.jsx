import { useState } from "react";

const citiesData = [
  {
    name: "Токио",

    description:
      "Столица Японии, известная своими неоновыми огнями, многолюдностью и современной архитектурой.",

    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/bf/Tokyo_Montage_2015.jpg",

    facts: [
      "Токио - самый населенный мегаполис в мире.",

      "Здесь расположена самая высокая башня в Японии - Токийская башня.",

      "В Токио проходят множество культурных событий и фестивалей.",
    ],
  },

  {
    name: "Киото",

    description:
      "Город на острове Хонсю, известный своими многочисленными классическими буддийскими храмами, а также садами, императорскими дворцами, синтоистскими святилищами и традиционными деревянными домами.",

    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Kyoto_montage.jpg/800px-Kyoto_montage.jpg",

    facts: [
      "В Киото насчитывается более 1600 буддийских храмов.",

      "Этот город был столицей Японии более тысячи лет.",
    ],
  },

  {
    name: "Осака",

    description:
      "Город в центральной части острова Хонсю, известен своими современными достопримечательностями и активной ночной жизнью.",

    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/4/4b/Osaka_montage.jpg",

    facts: [
      "Осака известна своим замком, который играл ключевую роль в объединении Японии в XVI веке.",

      "Город является кулинарной столицей Японии.",
    ],
  },

  {
    name: "Хоккайдо",

    description:
      "Самый северный остров Японии, известный своей природой, снежными фестивалями и уникальной культурой.",

    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/140829_Ichiko_of_Shiretoko_Goko_Lakes_Hokkaido_Japan04s3.jpg/1280px-140829_Ichiko_of_Shiretoko_Goko_Lakes_Hokkaido_Japan04s3.jpg",

    facts: [
      "Хоккайдо предлагает отличные условия для зимних видов спорта, особенно для лыжного спорта и сноубординга.",

      "Летом остров привлекает туристов своими цветущими лавандовыми полями.",
    ],
  },

  {
    name: "Нагоя",

    description:
      "Город в центре Хонсю, известен своим отраслевым влиянием и историческими достопримечательностями.",

    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Japan_Nagoya.png/800px-Japan_Nagoya.png",

    facts: [
      "Нагоя - один из важнейших промышленных городов Японии, центр автомобилестроения.",

      "Здесь находится известный Нагойский замок с позолоченными делфинами на крыше.",
    ],
  },
];

function CitySelector({ onCitySelect }) {
  const [selectedCity, setSelectedCity] = useState("");
  const handleChange = (event) => {
    const cityName = event.target.value;
    const city = citiesData.find((c) => c.name === cityName);
    setSelectedCity(cityName);
    onCitySelect(city);
  };
  return (
    <div className="selector">
      <h2>Select a city</h2>
      <select value={selectedCity} onChange={handleChange}>
        <option value="">Choose a city</option>
        {citiesData.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}
export default CitySelector;
