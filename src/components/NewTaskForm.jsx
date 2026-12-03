import { useState, useId } from "react";
import PropTypes from "prop-types";


const kDefaultFormState = {
  title: '',
  description: '',
};

const NewTaskForm = ({ onNewTask }) => {
  const localId = useId();
  const [formData, setFormData] = useState(kDefaultFormState);


  // handle 
  const handleChange = (event) => {
    const value = event.target.value;
    const name = event.target.name;

    setFormData(formData => {
      return {
        ...formData,
        [name]: value
      };
    });
  };


  // submit
  const handleSubmit = event => {
    event.preventDefault();
    onNewTask(formData);
    setFormData(kDefaultFormState);
  };

  const makeControlledInput = (inputName) => {
    return (
      <input
        type="text"
        name={inputName}
        id={`${inputName}${localId}`}
        value={formData[inputName]}
        onChange={handleChange}
      />
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor={`title${localId}`}>Task title: </label>
        {makeControlledInput('title')}
      </div>
      <div>
        <label htmlFor={`description${localId}`}>Description: </label>
        {makeControlledInput('description')}
      </div>

      <div>
        <input type="submit" value="Add Task" />
      </div>
    </form>
  );
};

NewTaskForm.propTypes = {
  onNewTask: PropTypes.func.isRequired,
};


export default NewTaskForm;