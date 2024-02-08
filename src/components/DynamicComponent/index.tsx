import get from "lodash/get";

export interface DynamicComponentProps {
  _componentTypes: Record<string, any>;
  _defaultComponent?: any;
  _field?: string;
  [key: string]: any;
}

const DynamicComponent = ({
  _componentTypes,
  _defaultComponent: DefaultComponent = () => null,
  _field = "__type",
  ...props
}: DynamicComponentProps) => {
  const Component =
    _componentTypes[get(props, _field)] ||
    _componentTypes["default"] ||
    DefaultComponent;
  return <Component {...props} />;
};

export default DynamicComponent;
