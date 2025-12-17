import { useState } from "react";

const HoverButton = (WrapperButton) => {
  function FinalButton(props) {
    const [count, setCount] = useState(0);

    const HoverTrigger = () => {
      setCount(prev => prev + 1);
    };

    return (
      <>
        <WrapperButton HoverTrigger={HoverTrigger} {...props} />
        <h4>{count}</h4>
      </>
    );
  }

  return FinalButton;
};

export default HoverButton;
