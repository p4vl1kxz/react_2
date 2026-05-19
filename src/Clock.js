import React, { Component } from 'react';

class Clock extends Component {
    constructor(props) {
        super(props);//Вызывает конструктор родительского класса Component

        this.state = {
            currentTime: new Date()//Здесь мы храним текущее время.
        };
    }

    static defaultProps = {//Значения по умолчанию.
        format: '24'
    };

    componentDidMount() {
        this.timer = setInterval(() => {//Запускает таймер.
            this.setState({
                currentTime: new Date()//Обновляет state.React видит изменение и перерисовывает компонент
            });
        }, 1000);
    }

    componentWillUnmount() {
        clearInterval(this.timer);//Обновляет state.React видит изменение и перерисовывает компонент.
    }

    getTimeWithTimezone(date, timezone) {//Переводит время в другой часовой пояс.
        if (!timezone) {
            return date;
        }

        const userOffset = -date.getTimezoneOffset() / 60;//Часовой пояс пользователя

        const sign = timezone[0] === '-' ? -1 : 1;

        const [hours, minutes] = timezone.slice(1).split(':');

        const targetOffset =
            sign * (parseInt(hours) + parseInt(minutes) / 60);//Переводим строку в число.

        const difference = targetOffset - userOffset;//Считает разницу между: текущим часовым поясом и нужным часовым поясом

        return new Date(date.getTime() + difference * 60 * 60 * 1000);//Добавляем разницу часов.
    }

    formatTime(date) {
        const { format } = this.props;

        let hours = date.getHours();//Получает часы.
        const minutes = String(date.getMinutes()).padStart(2, '0');//если 5,то 05
        const seconds = String(date.getSeconds()).padStart(2, '0');//То же самое для секунд.

        if (format === '12') {//Если нужен 12-часовой формат.
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12;//например 15 → 3

            return `${hours}:${minutes}:${seconds} ${ampm}`;
        }

        return `${String(hours).padStart(2, '0')}:${minutes}:${seconds}`;//Возврат 24-часового времени
    }

    render() {
        const { timezone } = this.props;

        const localTime = this.getTimeWithTimezone(
            this.state.currentTime,
            timezone//Берём текущее время и переводим в нужный timezone.
        );

        return (
            <div>
                <h2>{this.formatTime(localTime)}</h2>//Показывает время на странице.
            </div>
        );
    }
}

export default Clock;//Позволяет импортировать компонент