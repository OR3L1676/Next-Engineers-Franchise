// import { createContext, useContext, type ReactNode } from "react";
// import type { HomePageType

// interface HomePageContextType {
//   data: HomePageType;
//   children: ReactNode;
// }

// export const HomePageContext = createContext<HomePageContextType | undefined>(
//   undefined
// );

// export const HomePageProvider = ({ data, children }: HomePageContextType) => {
//   return (
//     <HomePageContext.Provider value={{ data, children }}>
//       {children}
//     </HomePageContext.Provider>
//   );
// };

// export const useHomePageContext = () => {
//   const context = useContext(HomePageContext);
//   if (!context) {
//     throw new Error(
//       "useHomePageContext must be used within a HomePageProvider"
//     );
//   }
//   return context;
// };
