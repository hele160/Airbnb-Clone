import React, { memo } from "react";
import { DemoWrapper } from "./style";
import Indicator from "@/base-ui/indicator";

const Demo = memo(() => {
  const names = ["张三", "李四", "王五", "赵六"];

  const [currentIndex, setCurrentIndex] = React.useState(0);
  function toggleClickHandle(isNext = true) {
    let newIndex = isNext ? currentIndex + 1 : currentIndex - 1;
    if (newIndex > names.length - 1) newIndex = 0;
    if (newIndex < 0) newIndex = names.length - 1;
    setCurrentIndex(newIndex);
  }

  return (
    <DemoWrapper>
      <div className="control">
        <button onClick={() => toggleClickHandle(false)}>上一个</button>
        <button onClick={() => toggleClickHandle(true)}>下一个</button>

        <div className="list">
          <Indicator currentIndex={currentIndex} >
            {names.map((item) => {
              return <button key={item}>{item}</button>;
            })}
          </Indicator>
        </div>
      </div>
    </DemoWrapper>
  );
});

export default Demo;
