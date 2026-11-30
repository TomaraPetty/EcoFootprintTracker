import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import { formatYMD } from '../../utils/formatDate';
import { connect } from 'react-redux';
import { deleteExperience } from '../../actions/profile';

const Experience = ({ experience, deleteExperience }) => {
  const experiences = experience.map((exp) => (
    <tr key={exp._id}>
      <td>{exp.company}</td>
      <td className='hide-sm'>{exp.title}</td>
      <td>
        {formatYMD(exp.from)} -{' '}
        {exp.to === null ? (
          ' Now'
        ) : (
          formatYMD(exp.to)
        )}
      </td>
      <td>
        <button
          onClick={() => deleteExperience(exp._id)}
          className='btn btn-secondary'
        >
          <i className='fas fa-trash-can'></i>
        </button>
      </td>
    </tr>
  ));

  return (
    <Fragment>
      <h2 className='my-2'>Commuting Habits</h2>
      <table className='table'>
        <thead>
          <tr>
            <th>Vehicle Type</th>
            <th className='hide-sm'>Miles Per Week</th>
            <th className='hide-sm'>Year to Date</th>
            <th />
          </tr>
        </thead>
        <tbody>{experiences}</tbody>
      </table>
    </Fragment>
  );
};

Experience.propTypes = {
  experience: PropTypes.array.isRequired,
  deleteExperience: PropTypes.func.isRequired,
};

export default connect(null, { deleteExperience })(Experience);
