export const PageLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <div className="relative flex w-full lg:w-3/4 md:ml-[25%] px-4 mt-12 lg:mt-8 h-screen overflow-y-auto py-3 md:py-8">
      {children}
    </div>
  );
};