import WeekPage from "./pages/WeekPage";

const weekRoutes = [
  {
    path: "/:topicSlug/:weekSlug",
    element: <WeekPage />,
  },
  {
    path: "/:topicSlug/:weekSlug/:dayId",
    element: <WeekPage />,
  },
];

export default weekRoutes;
