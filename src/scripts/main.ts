/** Single client entry: attaches behaviour to whatever data-attributes are on the page. */
import { initMenu } from './menu';
import { initAllTabs } from './tabs';
import { initAllAccordions } from './accordion';
import { initAllFans } from './fan';
import { initAllScrollers } from './scroller';

document.querySelectorAll<HTMLElement>('[data-header]').forEach(initMenu);
initAllFans(); // before tabs, so a tab opened from the URL hash can drive its carousel
initAllTabs();
initAllAccordions();
initAllScrollers();
