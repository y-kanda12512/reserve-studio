type Props = {
    children: React.ReactNode;
};

export const Tabs = ({ children }: Props) => {
    return <div className="flex">{children}</div>;
};
