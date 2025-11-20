from django.db import models
from django.contrib.auth.models import User
from django.utils.timezone import now

def today_date():
    return now().date()


class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    age = models.IntegerField(null=True, blank=True)
    height = models.FloatField(null=True, blank=True)
    weight = models.FloatField(null=True, blank=True)
    fitness_level = models.CharField(max_length=50, default="Beginner")
    six_am_consent = models.BooleanField(default=False)
    daily_category = models.CharField(max_length=50, default="motivation")

    def bmi(self):
        if self.height and self.weight:
            return round(self.weight / ((self.height / 100) ** 2), 2)
        return None

    def __str__(self):
        return self.user.username


class Workout(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    workout_type = models.CharField(max_length=50)
    duration = models.PositiveIntegerField()
    calories_burned = models.FloatField()
    date = models.DateField(default=today_date)   # FIXED


class WaterLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    glasses = models.PositiveIntegerField()
    date = models.DateField(default=today_date)   # FIXED


class SleepLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    hours = models.FloatField()
    quality = models.CharField(max_length=50, blank=True, null=True)
    date = models.DateField(default=today_date)   # FIXED


class Goal(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    goal_type = models.CharField(max_length=50)
    description = models.CharField(max_length=255)
    target_value = models.FloatField()
    current_value = models.FloatField(default=0)
    deadline = models.DateField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def progress_percent(self):
        if self.target_value == 0:
            return 0
        return round((self.current_value / self.target_value) * 100, 2)


class CompletedGoal(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    goal_type = models.CharField(max_length=50)
    description = models.CharField(max_length=255)
    target_value = models.FloatField()
    completed_at = models.DateTimeField(default=now)

    def __str__(self):
        return f"{self.user.username} - {self.description} (Completed)"


class Streak(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    current_streak = models.IntegerField(default=0)
    longest_streak = models.IntegerField(default=0)

    def update_streak(self, achieved_today):
        if achieved_today:
            self.current_streak += 1
            if self.current_streak > self.longest_streak:
                self.longest_streak = self.current_streak
        else:
            self.current_streak = 0
        self.save()
