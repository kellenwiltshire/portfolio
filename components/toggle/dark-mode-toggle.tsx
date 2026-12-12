import { Switch } from '@headlessui/react';
import { SunIcon } from '@heroicons/react/24/outline';
import { MoonIcon } from '@heroicons/react/24/solid';
import React, { SetStateAction } from 'react';

function classNames(...classes: Array<string>) {
	return classes.filter(Boolean).join(' ');
}

export default function Toggle({
	isDarkMode,
	setIsDarkMode,
}: {
	isDarkMode: boolean;
	setIsDarkMode: React.Dispatch<SetStateAction<boolean>>;
}) {
	return (
		<Switch
			checked={isDarkMode}
			onChange={setIsDarkMode}
			className={classNames(
				isDarkMode ? 'bg-nightowl-blue' : 'bg-lightowl-accent',
				'relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-lightowl-background focus:ring-lightowl-accent dark:focus:ring-nightowl-blue dark:focus:ring-offset-nightowl-background',
			)}
		>
			<span className='sr-only'>Dark mode</span>
			<span
				className={classNames(
					isDarkMode ? 'translate-x-5' : 'translate-x-0',
					'pointer-events-none relative inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200',
				)}
			>
				<span
					className={classNames(
						isDarkMode ? 'opacity-0 ease-out duration-100' : 'opacity-100 ease-in duration-200',
						'absolute inset-0 h-full w-full flex items-center justify-center transition-opacity',
					)}
					aria-hidden='true'
				>
					<SunIcon className='h-4 w-4 text-lightowl-foreground dark:text-nightowl-background' />
				</span>
				<span
					className={classNames(
						isDarkMode ? 'opacity-100 ease-in duration-200' : 'opacity-0 ease-out duration-100',
						'absolute inset-0 h-full w-full flex items-center justify-center transition-opacity',
					)}
					aria-hidden='true'
				>
					<MoonIcon className='h-4 w-4 text-lightowl-foreground dark:text-nightowl-background' />
				</span>
			</span>
		</Switch>
	);
}
