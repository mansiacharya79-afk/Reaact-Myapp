function Input(props) {
  return (
    <div>
      <label>{props.label}</label><br />
      <input
        type={props.type}
        placeholder={props.placeholder}
        onChange={props.onChange}
      />
      <br /><br />
    </div>
  );
}

export default Input;
