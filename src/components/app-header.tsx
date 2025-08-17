import { Fragment } from "react";

interface AppHeaderProps {
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

export const AppHeader = ({
  startAdornment = <Fragment />,
  endAdornment = <Fragment />,
}: AppHeaderProps) => {
  return (
    <header className="bg-background-100 border-b-background-300 shadow-down sticky top-0 grid h-[3.5rem] w-full grid-cols-1 items-center border-b px-3 pt-2 pb-3">
      <div className="flex justify-start">
        {startAdornment}
        <div className="flex items-center space-x-2 flex-1 justify-center">
          <div className="w-6 h-6 bg-[#00897B] rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">PA</span>
          </div>
          <h1 className="text-lg font-bold text-gray-800">PLAY ARENA</h1>
        </div>
      </div>

      {/* <div className="flex justify-center">
        <Link to="/">
          <img src={brandMark} alt="Company logo" className="h-7 w-auto" />
        </Link>
      </div> */}

      <div className="flex justify-end">{endAdornment}</div>
    </header>
  );
};
