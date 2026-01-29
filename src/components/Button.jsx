function Button({ name, onChange, count }) {
  const handlePlus = () => {
    if (count < 10) {
      onChange(count + 1);
    }
  };

  const handleMin = () => {
    if (count > 0) {
      onChange(count - 1);
    }
  };

  const handleClick = () => {
    if (name === 'plus') {
      handlePlus();
    } else {
      handleMin();
    }
  };

  return (
    <button onClick={handleClick}>
      {name === 'plus' ? '+' : '-'} 
    </button>
  );
}

export default Button;
