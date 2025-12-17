import { useState } from "react";

const ClickButton = (WrapperButton) => {
  function FinalButton(props) {
    const [count, setCount] = useState(0);

    const clickTrigger = () => {
      setCount(prev => prev + 1);
    };

    return (
      <>
        <WrapperButton clickTrigger={clickTrigger} {...props} />
        <h4>{count}</h4>
      </>
    );
  }

  return FinalButton;
};

export default ClickButton;
