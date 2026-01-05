import { Button as BaseButton } from '../../ui/button';

type BaseProps = React.ComponentProps<typeof BaseButton>;
// Maybe some customize/ logic here
type ButtonProps = {} & BaseProps;
const Button = ({ ...baseProps }: ButtonProps) => {
  return <BaseButton {...baseProps} />;
};
export default Button;
