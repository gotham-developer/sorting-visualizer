import MathText from '../components/MathText.jsx';

function ComplexityTable({ complexity }) {
  /* Safe destructuring with fallbacks to avoid rendering issues */
  const { best = '-', average = '-', worst = '-', space = '-' } = complexity || {};

  /* Table rows defined declaratively for cleaner JSX */
  const rows = [
    { label: 'Best', value: best },
    { label: 'Average', value: average },
    { label: 'Worst', value: worst },
    { label: 'Space', value: space },
  ];

  return (
    <table className='table table-sm mb-0'>
      <tbody>
        {rows.map(({ label, value }) => (
          <tr key={label}>
            <th>{label}</th>
            <td>
              <MathText expression={value} /> {/* Render math-safe complexity */}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ComplexityTable;
