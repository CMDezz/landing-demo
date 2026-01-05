import { Input as BaseInput } from '../../ui/input';

type BaseProps = React.ComponentProps<typeof BaseInput>;
// Maybe some customize/ logic here
type InputProps = {} & BaseProps;
const Input = ({ ...baseProps }: InputProps) => {
  return <BaseInput {...baseProps} />;
};
export default Input;
