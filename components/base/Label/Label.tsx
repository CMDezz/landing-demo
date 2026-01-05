import { Label as BaseLabel } from '../../ui/label';

type BaseProps = React.ComponentProps<typeof BaseLabel>;
// Maybe some customize/ logic here
type LabelProps = {} & BaseProps;
const Label = ({ ...baseProps }: LabelProps) => {
  return <BaseLabel {...baseProps} />;
};
export default Label;
