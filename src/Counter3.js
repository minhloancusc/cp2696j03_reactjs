import { useEffect, useState } from "react";
function Counter3() {
  let [like, setLike] = useState(0);
  let [dislike, setDisLike] = useState(0);
  useEffect(() => {
    console.log("like is updated", like);
    console.log("dislike is updated", dislike);
  },[like]);
  return (
    <div>
      <button onClick={() => setLike(like + 1)}>👍 {like}</button>
      <button onClick={() => setDisLike(dislike + 1)}>👎 {dislike}</button>
    </div>
  );
}

export default Counter3;
