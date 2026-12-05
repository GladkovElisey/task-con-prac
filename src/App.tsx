import { useState } from 'react';
import { data, IItem } from './data';
import { ThemeProvider, useTheme } from './Context';
import './styles.css';

type Theme = 'light' | 'dark';

export function App() {
    const [currentTheme, setCurrentTheme] = useState<Theme>('light');

    function changeTheme() {
        setCurrentTheme((theme) => (theme === 'light' ? 'dark' : 'light'));
    }

    return (
        <ThemeProvider theme={currentTheme}>
            <div className={`app app_${currentTheme}`}>
                <button onClick={changeTheme}>Toggle theme</button>
                <List data={data} />
            </div>
        </ThemeProvider>
    );
}

function List(props: { data: IItem[] }) {
    return (
        <div>
            {props.data.map((item) => (
                <ListItem caption={item.name} key={item.id} />
            ))}
        </div>
    );
}

function ListItem(props: { caption: string }) {
    const theme = useTheme();

    return <div className={`listItem listItem_${theme}`}>{props.caption}</div>;
}
