import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { MenuAction, setOffcanvas } from '../../actions/settingsAction';
const DefaultLink = (props) => {
	const dispatch = useDispatch();
	const onClick = (e) => {
		if (props.itemProps.hasSubMenu) {
			props.itemProps.toggleSubMenu(e);
		} else {
			dispatch(setOffcanvas(false));
			props.itemProps.activateMe({
				newLocation: props.to,
				selectedMenuLabel: props.label,
			});
		}
	};

	const { itemProps } = props;
	if (itemProps.id === 'main' || itemProps.id === 'app' || itemProps.id === 'extra' || itemProps.id === 'ui') {
		return itemProps.label;
	} else {
		return itemProps.children[0].props.className ? (
			<NavLink
				to={`${itemProps.to}`}
				onClick={(e) => {
					onClick(e);
				}}
				className={`${itemProps.hasSubMenu ? 'has-arrow' : ''}`}>
				<i className={itemProps.children[0].props.className}></i>
				<span>{itemProps.label}</span>
			</NavLink>
		) : (
			<NavLink
				to={`${itemProps.to}`}
				onClick={(e) => onClick(e)}>
				<span>{itemProps.label}</span>
			</NavLink>
		);
	}
};
export default DefaultLink;
