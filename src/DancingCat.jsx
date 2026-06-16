import "./DancingCat.css";

/**
 * 순수 CSS로 그린 춤추는 고양이.
 * @param {boolean} dancing  애니메이션 실행 여부
 * @param {number}  speed    한 동작 주기(초). 작을수록 빠름.
 */
export default function DancingCat({ dancing, speed }) {
  // 애니메이션 주기를 CSS 변수로 전달
  const style = {
    "--beat": `${speed}s`,
    animationPlayState: dancing ? "running" : "paused",
  };

  return (
    <div
      className={`cat ${dancing ? "cat--dancing" : ""}`}
      style={style}
      role="img"
      aria-label="춤추는 고양이"
    >
      <div className="cat__body">
        <div className="cat__tail" />
        <div className="cat__head">
          <div className="cat__ear cat__ear--left" />
          <div className="cat__ear cat__ear--right" />
          <div className="cat__face">
            <div className="cat__eye cat__eye--left" />
            <div className="cat__eye cat__eye--right" />
            <div className="cat__nose" />
            <div className="cat__whiskers cat__whiskers--left">
              <span /><span /><span />
            </div>
            <div className="cat__whiskers cat__whiskers--right">
              <span /><span /><span />
            </div>
          </div>
        </div>
        <div className="cat__arm cat__arm--left" />
        <div className="cat__arm cat__arm--right" />
        <div className="cat__leg cat__leg--left" />
        <div className="cat__leg cat__leg--right" />
      </div>
      <div className="cat__shadow" />
    </div>
  );
}
