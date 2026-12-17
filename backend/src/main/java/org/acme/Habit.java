package org.acme;

import jakarta.persistence.Entity;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Habit {
    // Propriedades da entidade Habit
    private String habitName;
    private String habitDescription;

    @Id
    @GeneratedValue
    private Long id;

    private String color = "#818cf8";
    private String frequency = "Todos os dias";
    private String reminderTime;
    private boolean reminderActive;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "habit_completed_dates", joinColumns = @JoinColumn(name = "habit_id"))
    @Column(name = "completed_date")
    private List<String> completedDates = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "habit_notes", joinColumns = @JoinColumn(name = "habit_id"))
    @OrderColumn(name = "note_order")
    private List<HabitNote> notes = new ArrayList<>();
    
    // Construtor cheio
    public Habit(String newHabitName, String newHabitDescription) {
        this.habitName = newHabitName;
        this.habitDescription = newHabitDescription;
    }
    // Construtor vazio
    public Habit() {
    }

    // Getters e Setters
    public String getHabitName() {
        return habitName;
    }

    public void setHabitName(String habitName) {
        this.habitName = habitName;
    }

    public String getHabitDescription() {
        return habitDescription;
    }

    public void setHabitDescription(String habitDescription) {
        this.habitDescription = habitDescription;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }

    public String getReminderTime() {
        return reminderTime;
    }

    public void setReminderTime(String reminderTime) {
        this.reminderTime = reminderTime;
    }

    public boolean isReminderActive() {
        return reminderActive;
    }

    public void setReminderActive(boolean reminderActive) {
        this.reminderActive = reminderActive;
    }

    public List<String> getCompletedDates() {
        return completedDates;
    }

    public void setCompletedDates(List<String> completedDates) {
        this.completedDates = completedDates == null ? new ArrayList<>() : completedDates;
    }

    public List<HabitNote> getNotes() {
        return notes;
    }

    public void setNotes(List<HabitNote> notes) {
        this.notes = notes == null ? new ArrayList<>() : notes;
    }
}
