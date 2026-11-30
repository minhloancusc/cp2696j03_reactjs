import { useEffect, useState } from "react";
function SlideImage() {
  const [count, setCount] = useState(1);
  const [flag, setFlag] = useState(true);
  useEffect(() => {
    const temp = setInterval(() => {
      if (flag) {
        if (count >= 10) {
          setFlag(false);
          setCount(count - 1);
        } else {
          setCount(count + 1);
        }
      } else {
        if (count <= 0) {
          setFlag(true);
          setCount(count + 1);
        } else {
          setCount(count - 1);
        }
      }
    }, 5000);

    return () => clearInterval(temp);
  }, [count, flag]);
  return (
    <div>
      <h1>Slide Images</h1>
      <h1>{count}</h1>
      <img src="/images/hinh1.jpg" style={{width:"300px"}}/> <br/>
      <img src={`/images/hinh${count}.jpg`} style={{width:"300px"}}/>
    </div>
  );
}

export default SlideImage;
