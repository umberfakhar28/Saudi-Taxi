import Tabs from "./Tabs";
import s from "./RouteLanding.module.css";

/**
 * Tabs for the hotel section of a route page: the generic Tabs with the
 * route-page look. All panels are in the HTML; the tab row scrolls sideways
 * on narrow screens.
 */
export default function RouteTabs({ idBase, tabs, children }: {
  idBase: string;
  tabs: { id: string; label: string }[];
  children: React.ReactNode[];
}) {
  return (
    <Tabs idBase={idBase} tabs={tabs} label="Cities" classes={{ root: s.tabs, list: s.tabList, tab: s.tab, panel: s.tabPanel }}>
      {children}
    </Tabs>
  );
}
