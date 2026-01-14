import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [imagesData, setImagesData] = useState([]);
  const [limit, setLimit] = useState(15);
  const [scroll, setscroll] = useState(0);

  async function getData() {
    const copyData = await axios.get(
      `https://picsum.photos/v2/list?page=2&limit=${limit}`
    );
    setImagesData(copyData.data);
  }
  let dataI = (
    <h1 className="text-4xl capitalize tracking-wider">loading...</h1>
  );

  function loaddata() {
    const scrollPosition = window.scrollY + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;
    if (scrollPosition >= pageHeight - 50 ) {
      setLimit(limit+4)
    }
  }
  useEffect(
    () => {
      getData();
    },
    [dataI], [limit]
  );
  useEffect(
    () => {
      loaddata();
    },
    [scroll]
  );

  if (imagesData.length > 0) {
    dataI = imagesData.map(function (elem, idx) {
      return (
        <div className="w-[20%] h-60 bg-white rounded-2xl overflow-hidden ">
          <img
            className="w-full h-full object-cover"
            src={elem.download_url}
            alt=""
          />
        </div>
      );
    });
  }
  window.addEventListener("scroll", (ele) => {
    setscroll(window.scrollY);
    // console.log(scroll);
  });

  return (
    <>
      <div className="bg-gray-700 text-white h-auto flex justify-center items-center gap-5 py-10 flex-col">
        <h1 className="bg-gray-900 rounded-xl px-5 py-2 h-fit w-fit capitalize text-3xl">
          infinite scrolling
        </h1>
        <div className="bg-amber-400 min-h-[80vh] relative py-10 w-[95%] flex flex-wrap gap-2 items-center justify-center">
          {dataI}
        </div>
      </div>
      {/* <div className="h-screen w-full bg-amber-600"></div>
      <div className="h-screen w-full bg-amber-600"></div>
      <div className="h-screen w-full bg-amber-600"></div> */}
    </>
  );
};

export default App;
