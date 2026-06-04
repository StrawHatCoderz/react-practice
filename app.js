import { createRoot } from 'https://esm.sh/react-dom@19/client';
import React from 'https://esm.sh/react@19';

const element = React.createElement(
	'h1',
	{ style: { color: 'green' } },
	'Hello from React 19!',
);

class CounterText extends React.Component {
	constructor(props) {
		super(props);
	}

	render() {
		return React.createElement(
			'p',
			null,
			`Counter value: ${this.props.countValue}`,
		);
	}
}

class Button extends React.Component {
	constructor(props) {
		super(props);
	}

	render() {
		return React.createElement(
			'button',
			{ onClick: this.props.onClick },
			this.props.btnName,
		);
	}
}

class Counter extends React.Component {
	constructor(props) {
		super(props);
		this.state = { count: 0 };
		this.increment = this.increment.bind(this);
		this.decrement = this.decrement.bind(this);
	}

	increment() {
		this.setState({ count: this.state.count + 1 });
	}

	decrement() {
		this.setState({ count: this.state.count - 1 });
	}

	render() {
		return React.createElement(
			'div',
			null,
			React.createElement(CounterText, { countValue: this.state.count }),
			React.createElement(Button, {
				btnName: 'increment',
				onClick: this.increment,
			}),
			React.createElement(Button, {
				btnName: 'decrement',
				onClick: this.decrement,
			}),
		);
	}
}

const root = createRoot(document.getElementById('root'));
root.render(
	React.createElement('div', null, React.createElement(Counter), React.createElement(Counter)),
);
