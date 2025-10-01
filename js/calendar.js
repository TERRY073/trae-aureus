/**
 * FitCoach Pro - Calendar JavaScript
 * Author: FitCoach Pro Team
 * Version: 1.0
 */

document.addEventListener('DOMContentLoaded', function() {
    initCalendar();
});

function initCalendar() {
    const calendarEl = document.getElementById('calendar');
    
    if (!calendarEl) return;
    
    // Current date
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth();
    
    // Calendar container
    const calendar = document.createElement('div');
    calendar.className = 'calendar-container';
    
    // Calendar header
    const calendarHeader = document.createElement('div');
    calendarHeader.className = 'calendar-header';
    
    // Previous month button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'calendar-nav-btn';
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentYear, currentMonth);
    });
    
    // Next month button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'calendar-nav-btn';
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentYear, currentMonth);
    });
    
    // Month and year display
    const monthYearDisplay = document.createElement('h3');
    monthYearDisplay.className = 'month-year';
    
    calendarHeader.appendChild(prevBtn);
    calendarHeader.appendChild(monthYearDisplay);
    calendarHeader.appendChild(nextBtn);
    
    // Calendar grid
    const calendarGrid = document.createElement('div');
    calendarGrid.className = 'calendar-grid';
    
    // Days of week
    const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    
    daysOfWeek.forEach(day => {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day-name';
        dayEl.textContent = day;
        calendarGrid.appendChild(dayEl);
    });
    
    // Calendar days
    for (let i = 0; i < 42; i++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        calendarGrid.appendChild(dayEl);
    }
    
    calendar.appendChild(calendarHeader);
    calendar.appendChild(calendarGrid);
    
    // Booking form
    const bookingForm = document.createElement('div');
    bookingForm.className = 'booking-form';
    bookingForm.innerHTML = `
        <h3>Reservar Sesión</h3>
        <form id="bookingForm">
            <div class="form-group">
                <label for="bookingDate">Fecha Seleccionada</label>
                <input type="text" id="bookingDate" readonly>
            </div>
            <div class="form-group">
                <label for="bookingTime">Hora</label>
                <select id="bookingTime" required>
                    <option value="">Seleccionar hora</option>
                </select>
            </div>
            <div class="form-group">
                <label for="bookingType">Tipo de Sesión</label>
                <select id="bookingType" required>
                    <option value="">Seleccionar tipo</option>
                    <option value="personal">Entrenamiento Personal</option>
                    <option value="group">Clase Grupal</option>
                    <option value="assessment">Evaluación Física</option>
                    <option value="nutrition">Consulta Nutricional</option>
                </select>
            </div>
            <div class="form-group">
                <label for="bookingNotes">Notas</label>
                <textarea id="bookingNotes" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Confirmar Reserva</button>
        </form>
    `;
    
    calendar.appendChild(bookingForm);
    calendarEl.appendChild(calendar);
    
    // Current month and year
    let currentMonth = month;
    let currentYear = year;
    
    // Available time slots
    const availableTimeSlots = {
        1: ['09:00', '10:00', '11:00', '16:00', '17:00', '18:00'],
        2: ['09:00', '10:00', '11:00', '16:00', '17:00', '18:00'],
        3: ['09:00', '10:00', '11:00', '16:00', '17:00', '18:00'],
        4: ['09:00', '10:00', '11:00', '16:00', '17:00', '18:00'],
        5: ['09:00', '10:00', '11:00', '16:00', '17:00', '18:00'],
        6: ['10:00', '11:00', '12:00'],
        0: [] // Sunday - no sessions
    };
    
    // Booked sessions (in a real app, this would come from a database)
    const bookedSessions = [
        { date: new Date(year, month, 15), time: '10:00', type: 'personal' },
        { date: new Date(year, month, 16), time: '11:00', type: 'group' },
        { date: new Date(year, month, 20), time: '17:00', type: 'assessment' }
    ];
    
    // Render calendar
    function renderCalendar(year, month) {
        // Update month and year display
        const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        monthYearDisplay.textContent = `${monthNames[month]} ${year}`;
        
        // Get first day of month
        const firstDay = new Date(year, month, 1).getDay();
        
        // Get number of days in month
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Get calendar days
        const calendarDays = calendarGrid.querySelectorAll('.calendar-day');
        
        // Clear calendar
        calendarDays.forEach(day => {
            day.textContent = '';
            day.className = 'calendar-day';
            day.removeAttribute('data-date');
        });
        
        // Fill calendar with days
        for (let i = 0; i < daysInMonth; i++) {
            const dayEl = calendarDays[i + firstDay];
            const dayNum = i + 1;
            const currentDate = new Date(year, month, dayNum);
            
            dayEl.textContent = dayNum;
            dayEl.setAttribute('data-date', `${year}-${month + 1}-${dayNum}`);
            
            // Check if day is in the past
            if (currentDate < new Date().setHours(0, 0, 0, 0)) {
                dayEl.classList.add('past');
            } else {
                // Check if day has available sessions
                const dayOfWeek = currentDate.getDay();
                if (availableTimeSlots[dayOfWeek].length > 0) {
                    dayEl.classList.add('available');
                    
                    // Check if day has booked sessions
                    const hasBookedSession = bookedSessions.some(session => 
                        session.date.getDate() === dayNum && 
                        session.date.getMonth() === month && 
                        session.date.getFullYear() === year
                    );
                    
                    if (hasBookedSession) {
                        dayEl.classList.add('booked');
                    }
                    
                    // Add click event
                    dayEl.addEventListener('click', () => {
                        // Remove active class from all days
                        calendarDays.forEach(day => day.classList.remove('active'));
                        
                        // Add active class to clicked day
                        dayEl.classList.add('active');
                        
                        // Update booking form
                        updateBookingForm(currentDate);
                    });
                }
            }
        }
    }
    
    // Update booking form
    function updateBookingForm(date) {
        // Update selected date
        const bookingDate = document.getElementById('bookingDate');
        bookingDate.value = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
        
        // Update available time slots
        const bookingTime = document.getElementById('bookingTime');
        bookingTime.innerHTML = '<option value="">Seleccionar hora</option>';
        
        const dayOfWeek = date.getDay();
        const availableTimes = availableTimeSlots[dayOfWeek];
        
        // Filter out already booked times for this date
        const bookedTimes = bookedSessions
            .filter(session => 
                session.date.getDate() === date.getDate() && 
                session.date.getMonth() === date.getMonth() && 
                session.date.getFullYear() === date.getFullYear()
            )
            .map(session => session.time);
        
        availableTimes.forEach(time => {
            if (!bookedTimes.includes(time)) {
                const option = document.createElement('option');
                option.value = time;
                option.textContent = time;
                bookingTime.appendChild(option);
            }
        });
    }
    
    // Initialize calendar
    renderCalendar(currentYear, currentMonth);
    
    // Handle booking form submission
    const form = document.getElementById('bookingForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const date = document.getElementById('bookingDate').value;
        const time = document.getElementById('bookingTime').value;
        const type = document.getElementById('bookingType').value;
        const notes = document.getElementById('bookingNotes').value;
        
        // In a real application, you would send this data to a server
        // For this demo, we'll just show a success message
        
        // Show success message
        window.showToast('¡Reserva confirmada! Te hemos enviado un email con los detalles.', 'success');
        
        // Reset form
        form.reset();
        
        // Update calendar (in a real app, this would fetch updated data from the server)
        const [day, month, year] = date.split('/').map(Number);
        bookedSessions.push({
            date: new Date(year, month - 1, day),
            time,
            type
        });
        
        renderCalendar(currentYear, currentMonth);
    });
}