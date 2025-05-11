import React, { useEffect, useRef, useState } from 'react';
import { connect, useDispatch, useSelector } from 'react-redux';
import {
	setThemeColor,
	setFontStyle,
	setLightTheme,
	setRtlVersion,
	setHorizontalMenu,
	setMiniSidebar,
	setMiniSidebarMenuOn,
} from '../../actions/settingsAction';

const ThemeSetting = ({
	setThemeColor,
	themeColor,
	setFontStyle,
	fontStyle,
	setLightTheme,
	lightVersion,
	setRtlVersion,
	RtlVersion,
	horizontalMenu,
	setMiniSidebar,
	setHorizontalMenu,
	miniSidebar,
	setMiniSidebarMenuOn,
	miniSideMenuOn,
}) => {
	const [openSettingBar, setOpenSettingBar] = useState(false);
	const dispatch = useDispatch();
	const settingsRef = useRef(null);

	useEffect(() => {
		const handleOutsideClick = (event) => {
			if (settingsRef.current && !settingsRef.current.contains(event.target)) {
				setOpenSettingBar(false);
			}
		};

		document.addEventListener('mousedown', handleOutsideClick);

		return () => {
			document.removeEventListener('mousedown', handleOutsideClick);
		};
	}, []);

	return (
		<div
			ref={settingsRef}
			className={`themesetting ${openSettingBar ? ' open' : ''}`}>
			<span
				className='theme_btn'
				onClick={() => setOpenSettingBar(!openSettingBar)}>
				<i className='icon-magic-wand'></i>
			</span>
			<div className='card theme_color'>
				<div className='header'>
					<h2> رنگ تم</h2>
				</div>
				<ul className='choose-skin list-unstyled mb-0'>
					<li
						data-theme='green'
						className={themeColor === 'theme-green' ? 'active' : ''}
						onClick={() => setThemeColor('theme-green')}>
						<div className='green mr-1'></div>
					</li>
					<li
						data-theme='orange'
						className={themeColor === 'theme-orange' ? 'active' : ''}
						onClick={() => setThemeColor('theme-orange')}>
						<div className='orange mr-1'></div>
					</li>
					<li
						data-theme='blush'
						className={themeColor === 'theme-blush' ? 'active' : ''}
						onClick={() => setThemeColor('theme-blush')}>
						<div className='blush mr-1'></div>
					</li>
					<li
						data-theme='cyan'
						className={themeColor === 'theme-cyan' ? 'active' : ''}
						onClick={() => setThemeColor('theme-cyan')}>
						<div className='cyan mr-1'></div>
					</li>
					<li
						data-theme='indigo'
						className={themeColor === 'theme-indigo' ? 'active' : ''}
						onClick={() => setThemeColor('theme-indigo')}>
						<div className='indigo mr-1'></div>
					</li>
					<li
						data-theme='red'
						className={themeColor === 'theme-red' ? 'active' : ''}
						onClick={() => setThemeColor('theme-red')}>
						<div className='red mr-1'></div>
					</li>
				</ul>
			</div>
			<div className='card font_setting'>
				<div className='header'>
					<h2> تنظیمات فونت</h2>
				</div>
				<div>
					<div className='fancy-radio mb-2'>
						<label>
							<input
								name='font'
								value='Yekan'
								type='radio'
								onChange={() => setFontStyle('Yekan')}
								checked={fontStyle === 'Yekan' && 'checked'}
							/>
							<span>
								<i></i>یکان
							</span>
						</label>
					</div>
					<div className='fancy-radio mb-2'>
						<label>
							<input
								name='font'
								value='Vazir'
								type='radio'
								onChange={() => setFontStyle('Vazir')}
								checked={fontStyle === 'Vazir' ? 'checked' : ''}
							/>
							<span>
								<i></i>وزیر
							</span>
						</label>
					</div>
					<div className='fancy-radio'>
						<label>
							<input
								name='font'
								value='IranianSans'
								onChange={() => setFontStyle('IranianSans')}
								type='radio'
								checked={fontStyle === 'IranianSans' ? 'checked' : ''}
							/>
							<span>
								<i></i>ایران سنس
							</span>
						</label>
					</div>
				</div>
			</div>
			<div className='card setting_switch'>
				<div className='header'>
					<h2>تنظیمات</h2>
				</div>
				<ul className='list-group'>
					<li className='list-group-item'>
						تم روشن
						<div className='float-right'>
							<label className='switch'>
								<input
									type='checkbox'
									className='lv-btn'
									onChange={() => setLightTheme(!lightVersion)}
									checked={lightVersion ? 'checked' : ''}
								/>
								<span className='slider round'></span>
							</label>
						</div>
					</li>
					<li className='list-group-item'>
						راست چین
						<div className='float-right'>
							<label className='switch'>
								<input
									type='checkbox'
									className='rtl-btn'
									onChange={() => setRtlVersion(!RtlVersion)}
									checked={RtlVersion}
								/>
								<span className='slider round'></span>
							</label>
						</div>
					</li>
					<li className='list-group-item'>
						منو کوچک
						<div className='float-right'>
							<label className='switch'>
								<input
									type='checkbox'
									className='mini-sidebar-btn'
									onChange={() => {
										setMiniSidebar(!miniSidebar);
										setMiniSidebarMenuOn(!miniSideMenuOn);
									}}
									checked={miniSidebar}
								/>
								<span className='slider round'></span>
							</label>
						</div>
					</li>
				</ul>
			</div>
			<div className='card'>
				<div className='form-group'>
					<label className='d-block'>
						بازدید <span className='float-right'>77%</span>
					</label>
					<div className='progress progress-xxs'>
						<div
							className='progress-bar progress-bar-success'
							role='progressbar'
							aria-valuenow='77'
							aria-valuemin='0'
							aria-valuemax='100'
							style={{ width: '77%' }}></div>
					</div>
				</div>
				<div className='form-group'>
					<label className='d-block'>
						کاربران<span className='float-right'>50%</span>
					</label>
					<div className='progress progress-xxs'>
						<div
							className='progress-bar progress-bar-warning'
							role='progressbar'
							aria-valuenow='50'
							aria-valuemin='0'
							aria-valuemax='100'
							style={{ width: '50%' }}></div>
					</div>
				</div>
			</div>
		</div>
	);
};

const mapStateToProps = (state) => ({
	themeColor: state.settings.themeColor,
	fontStyle: state.settings.fontStyle,
	lightVersion: state.settings.lightVersion,
	RtlVersion: state.settings.RtlVersion,
	horizontalMenu: state.settings.horizontalMenu,
	miniSidebar: state.settings.miniSidebar,
	miniSideMenuOn: state.settings.miniSideMenuOn,
});

const mapDispatchToProps = (dispatch) => ({
	setThemeColor: (e) => dispatch(setThemeColor(e)),
	setFontStyle: (e) => dispatch(setFontStyle(e)),
	setMiniSidebar: (e) => dispatch(setMiniSidebar(e)),
	setLightTheme: (e) => dispatch(setLightTheme(e)),
	setRtlVersion: (e) => dispatch(setRtlVersion(e)),
	setHorizontalMenu: (e) => dispatch(setHorizontalMenu(e)),
	setMiniSidebarMenuOn: (e) => dispatch(setMiniSidebarMenuOn(e)),
});

export default connect(mapStateToProps, mapDispatchToProps)(ThemeSetting);
