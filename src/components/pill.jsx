import {
  FaDocker,
  FaGit,
  FaJs,
  FaLaravel,
  FaPython,
  FaReact,
} from 'react-icons/fa';
import { FaCircleUser, FaFlutter } from 'react-icons/fa6';

export default function Pill({ children, icon }) {
  const icons = {
    laravel: FaLaravel,
    flutter: FaFlutter,
    react: FaReact,
    docker: FaDocker,
    git: FaGit,
    javascript: FaJs,
    python: FaPython,
    servicenow: FaCircleUser
  };

  const Icon = icons[icon] || FaReact;

  return (
<span className="inline-flex items-center gap-2 px-3 py-1 text-3xl leading-none rounded-full font-medium bg-zinc-100 dark:bg-[#241b2f] text-zinc-700 dark:text-zinc-300">
  <Icon size={25}/>
  {children}
</span>
  );
}